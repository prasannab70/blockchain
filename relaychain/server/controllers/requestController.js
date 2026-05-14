const Request = require('../models/Request');

// POST /api/requests — Create a new request
exports.createRequest = async (req, res) => {
  try {
    const { type, details, gpsLat, gpsLng, urgency, zone, timestamp, offlineId } = req.body;

    if (!type || !details || gpsLat == null || gpsLng == null) {
      return res.status(400).json({ message: 'Type, details, gpsLat, and gpsLng are required.' });
    }

    const validTypes = ['food', 'medical', 'shelter', 'missing_person', 'supply'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ message: `Invalid type. Must be one of: ${validTypes.join(', ')}` });
    }

    const validUrgency = ['critical', 'high', 'medium', 'low'];
    const reqUrgency = validUrgency.includes(urgency) ? urgency : 'medium';

    const newRequest = new Request({
      type,
      details,
      gpsLat,
      gpsLng,
      submittedBy: req.user._id,
      timestamp: timestamp || Date.now(),
      urgency: reqUrgency,
      zone: zone || req.user.zone,
      offlineId: offlineId || null,
    });

    await newRequest.save();
    await newRequest.populate('submittedBy', 'name email role zone');

    // Emit Socket.io event to zone room
    const io = req.app.get('io');
    if (io) {
      io.to(newRequest.zone).emit('new_request', {
        request: newRequest,
        timestamp: new Date().toISOString(),
        sender: { id: req.user._id, name: req.user.name },
      });
    }

    res.status(201).json({ message: 'Request created successfully.', request: newRequest });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ message: 'Server error creating request.' });
  }
};

// GET /api/requests — Get all requests (filterable, paginated)
exports.getRequests = async (req, res) => {
  try {
    const { type, status, zone, urgency, page = 1, limit = 20, submittedBy } = req.query;
    const filter = {};

    if (type) filter.type = type;
    if (status) filter.status = status;
    if (zone) filter.zone = zone;
    if (urgency) filter.urgency = urgency;
    if (submittedBy) filter.submittedBy = submittedBy;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Request.countDocuments(filter);
    const requests = await Request.find(filter)
      .populate('submittedBy', 'name email role zone')
      .populate('assignedTo', 'name email role')
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      requests,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ message: 'Server error fetching requests.' });
  }
};

// GET /api/requests/:id — Get single request
exports.getRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('submittedBy', 'name email role zone')
      .populate('assignedTo', 'name email role');

    if (!request) {
      return res.status(404).json({ message: 'Request not found.' });
    }

    res.json({ request });
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({ message: 'Server error fetching request.' });
  }
};

// PATCH /api/requests/:id/status — Update status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'verified', 'rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status.' });
    }

    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('submittedBy', 'name email role zone');

    if (!request) {
      return res.status(404).json({ message: 'Request not found.' });
    }

    res.json({ message: 'Status updated.', request });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Server error updating status.' });
  }
};

// POST /api/requests/sync — Bulk sync offline records
exports.syncRequests = async (req, res) => {
  try {
    const { records } = req.body;

    if (!Array.isArray(records) || records.length === 0) {
      return res.status(400).json({ message: 'Records array is required.' });
    }

    const results = { synced: 0, duplicates: 0, errors: 0, syncedIds: [] };

    for (const record of records) {
      try {
        // Check for duplicate: same submittedBy + same timestamp
        const existing = await Request.findOne({
          submittedBy: req.user._id,
          timestamp: new Date(record.timestamp),
        });

        if (existing) {
          results.duplicates++;
          results.syncedIds.push({ offlineId: record.offlineId, serverId: existing._id, duplicate: true });
          continue;
        }

        const newRequest = new Request({
          type: record.type,
          details: record.details,
          gpsLat: record.gpsLat,
          gpsLng: record.gpsLng,
          submittedBy: req.user._id,
          timestamp: record.timestamp || Date.now(),
          urgency: record.urgency || 'medium',
          zone: record.zone || req.user.zone,
          syncedAt: new Date(),
          offlineId: record.offlineId || null,
        });

        await newRequest.save();
        results.synced++;
        results.syncedIds.push({ offlineId: record.offlineId, serverId: newRequest._id, duplicate: false });

        // Emit socket event for each synced request
        const io = req.app.get('io');
        if (io) {
          io.to(newRequest.zone).emit('new_request', {
            request: newRequest,
            timestamp: new Date().toISOString(),
            sender: { id: req.user._id, name: req.user.name },
            synced: true,
          });
        }
      } catch (err) {
        results.errors++;
        console.error('Sync single record error:', err.message);
      }
    }

    res.json({
      message: `Sync complete. ${results.synced} synced, ${results.duplicates} duplicates, ${results.errors} errors.`,
      results,
    });
  } catch (error) {
    console.error('Sync error:', error);
    res.status(500).json({ message: 'Server error during sync.' });
  }
};
