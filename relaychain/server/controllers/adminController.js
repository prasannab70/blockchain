const Request = require('../models/Request');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const Alert = require('../models/Alert');

exports.getStats = async (req, res) => {
  try {
    const [total, pending, verified, rejected, byType, byZone, overTime, totalUsers, activeUsers] = await Promise.all([
      Request.countDocuments(), Request.countDocuments({ status: 'pending' }),
      Request.countDocuments({ status: 'verified' }), Request.countDocuments({ status: 'rejected' }),
      Request.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
      Request.aggregate([{ $group: { _id: '$zone', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
      Request.aggregate([{ $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } }, count: { $sum: 1 } } }, { $sort: { _id: 1 } }, { $limit: 30 }]),
      User.countDocuments(), User.countDocuments({ isActive: true }),
    ]);
    res.json({
      success: true,
      stats: {
        totalRequests: total, pendingCount: pending, verifiedCount: verified, rejectedCount: rejected,
        totalUsers, activeUsers,
        byType: byType.map(t => ({ name: t._id, value: t.count })),
        byZone: byZone.map(z => ({ name: z._id, value: z.count })),
        overTime: overTime.map(d => ({ date: d._id, count: d.count })),
      },
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: 'Server error fetching stats.' });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await User.countDocuments();
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit));
    res.json({ success: true, users, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } });
  } catch (error) {
    console.error('Users error:', error);
    res.status(500).json({ message: 'Server error fetching users.' });
  }
};

exports.toggleUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}.`, user: user.toJSON() });
  } catch (error) {
    console.error('Toggle error:', error);
    res.status(500).json({ message: 'Server error toggling user.' });
  }
};

// POST /api/admin/broadcast — Save alert to DB and emit via Socket.io
exports.broadcast = async (req, res) => {
  try {
    const { message, severity, zones, targetRole } = req.body;
    if (!message) return res.status(400).json({ message: 'Broadcast message is required.' });

    // Save alert to database
    const alert = await Alert.create({
      message,
      severity: severity || 'high',
      zones: zones || ['all'],
      targetRole: targetRole || 'all',
      sentBy: req.user._id,
      createdAt: new Date(),
    });

    // Populate sentBy for the response
    await alert.populate('sentBy', 'name role');

    // Emit via Socket.io to ALL connected clients
    const io = req.app.get('io');
    if (io) {
      io.emit('new_alert', {
        _id: alert._id,
        message: alert.message,
        severity: alert.severity,
        zones: alert.zones,
        targetRole: alert.targetRole,
        createdAt: alert.createdAt,
        sentBy: alert.sentBy,
      });
    }

    res.json({ success: true, alert });
  } catch (error) {
    console.error('Broadcast error:', error);
    res.status(500).json({ message: 'Server error sending broadcast.' });
  }
};

// GET /api/alerts — Get all alerts (accessible to all authenticated users)
exports.getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find()
      .populate('sentBy', 'name role')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ success: true, alerts });
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({ message: 'Server error fetching alerts.' });
  }
};

// POST /api/alerts/:id/acknowledge — Mark alert as read
exports.acknowledgeAlert = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) return res.status(404).json({ message: 'Alert not found.' });

    if (!alert.readBy.map(id => id.toString()).includes(req.user._id.toString())) {
      alert.readBy.push(req.user._id);
      await alert.save();
    }

    res.json({ success: true, message: 'Alert acknowledged.' });
  } catch (error) {
    console.error('Acknowledge error:', error);
    res.status(500).json({ message: 'Server error acknowledging alert.' });
  }
};

exports.getAuditLog = async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await AuditLog.countDocuments();
    const logs = await AuditLog.find()
      .populate('requestId', 'type urgency zone status')
      .populate('performedBy', 'name email role')
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    res.json({ success: true, logs, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } });
  } catch (error) {
    console.error('Audit log error:', error);
    res.status(500).json({ message: 'Server error fetching audit log.' });
  }
};

exports.exportCSV = async (req, res) => {
  try {
    const requests = await Request.find().populate('submittedBy', 'name email role').populate('assignedTo', 'name email').sort({ timestamp: -1 });
    const headers = ['ID','Type','Urgency','Status','Zone','GPS Lat','GPS Lng','Submitted By','Email','Assigned To','Timestamp','Blockchain Hash','TX Hash'];
    const rows = requests.map(r => [r._id, r.type, r.urgency, r.status, r.zone, r.gpsLat, r.gpsLng, r.submittedBy?.name || '', r.submittedBy?.email || '', r.assignedTo?.name || '', r.timestamp?.toISOString() || '', r.blockchainHash || '', r.txHash || '']);
    const csv = [headers.join(','), ...rows.map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=relaychain_requests.csv');
    res.send(csv);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ message: 'Server error exporting data.' });
  }
};
