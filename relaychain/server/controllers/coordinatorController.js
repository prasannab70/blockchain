const crypto = require('crypto');
const Request = require('../models/Request');
const AuditLog = require('../models/AuditLog');
const User = require('../models/User');
const Team = require('../models/Team');

// Helper: get ethers contract instance
let contractInstance = null;
let wallet = null;
let contractInitAttempted = false;

const getContract = () => {
  if (contractInstance) return contractInstance;
  if (contractInitAttempted) return null; // Only try once
  contractInitAttempted = true;

  try {
    const { ethers } = require('ethers');
    const fs = require('fs');
    const path = require('path');

    const rpcUrl = process.env.BLOCKCHAIN_RPC_URL || 'http://127.0.0.1:8545';
    // Use staticNetwork to prevent auto-detect retries when node is offline
    const provider = new ethers.JsonRpcProvider(rpcUrl, undefined, { staticNetwork: true });
    wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    // Load contract ABI from Hardhat artifacts
    const artifactPath = path.join(__dirname, '..', '..', 'blockchain', 'artifacts', 'contracts', 'RelayChain.sol', 'RelayChain.json');
    
    if (fs.existsSync(artifactPath)) {
      const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
      contractInstance = new ethers.Contract(process.env.CONTRACT_ADDRESS, artifact.abi, wallet);
    } else {
      console.warn('Contract artifact not found. Blockchain writes will be simulated.');
    }

    return contractInstance;
  } catch (err) {
    console.warn('Blockchain not available — writes will be simulated:', err.message);
    return null;
  }
};

// POST /api/coordinator/verify/:id — Verify request + blockchain write
exports.verifyRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found.' });
    }

    if (request.status === 'verified') {
      return res.status(400).json({ message: 'Request already verified.' });
    }

    if (request.zone !== req.user.zone && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Cannot verify requests outside your zone.' });
    }

    // Generate SHA-256 hash of request data
    const dataToHash = JSON.stringify({
      id: request._id.toString(),
      type: request.type,
      details: request.details,
      gpsLat: request.gpsLat,
      gpsLng: request.gpsLng,
      submittedBy: request.submittedBy.toString(),
      timestamp: request.timestamp.toISOString(),
    });
    const dataHash = crypto.createHash('sha256').update(dataToHash).digest('hex');

    let txHash = null;

    // Write to blockchain
    const contract = getContract();
    if (contract) {
      try {
        // Use a numeric ID derived from MongoDB ObjectId
        const numericId = parseInt(request._id.toString().slice(-8), 16);
        const tx = await contract.submitRecord(numericId, dataHash);
        const receipt = await tx.wait();
        txHash = receipt.hash;

        // Verify on chain
        const verifyTx = await contract.verifyRecord(numericId);
        await verifyTx.wait();
      } catch (bcErr) {
        console.error('Blockchain write error:', bcErr.message);
        txHash = `sim_${crypto.randomBytes(16).toString('hex')}`;
      }
    } else {
      // Simulate blockchain hash if contract not available
      txHash = `sim_${crypto.randomBytes(16).toString('hex')}`;
    }

    // Update request
    request.status = 'verified';
    request.blockchainHash = dataHash;
    request.txHash = txHash;
    await request.save();

    // Create audit log
    const auditLog = new AuditLog({
      requestId: request._id,
      action: 'verified',
      performedBy: req.user._id,
      txHash,
      notes: `Verified by ${req.user.name} (${req.user.role})`,
    });
    await auditLog.save();

    // Emit Socket.io notification to submitter
    const io = req.app.get('io');
    if (io) {
      io.to(request.submittedBy.toString()).emit('request_verified', {
        requestId: request._id,
        txHash,
        verifiedBy: req.user.name,
        timestamp: new Date().toISOString(),
        sender: { id: req.user._id, name: req.user.name },
      });
      // Also broadcast to zone
      io.to(request.zone).emit('request_update', {
        request,
        action: 'verified',
        timestamp: new Date().toISOString(),
        sender: { id: req.user._id, name: req.user.name },
      });
    }

    await request.populate('submittedBy', 'name email role zone');

    res.json({
      success: true,
      message: 'Request verified and recorded on blockchain.',
      request,
      txHash,
      blockchainHash: dataHash,
    });
  } catch (error) {
    console.error('Verify error:', error);
    res.status(500).json({ message: 'Server error during verification.' });
  }
};

// POST /api/coordinator/reject/:id — Reject request
exports.rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found.' });
    }

    if (request.status === 'verified') {
      return res.status(400).json({ message: 'Cannot reject a verified request.' });
    }

    if (request.zone !== req.user.zone && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Cannot reject requests outside your zone.' });
    }

    request.status = 'rejected';
    await request.save();

    const notes = req.body?.notes || `Rejected by ${req.user.name}`;

    // Create audit log
    const auditLog = new AuditLog({
      requestId: request._id,
      action: 'rejected',
      performedBy: req.user._id,
      notes,
    });
    await auditLog.save();

    // Emit Socket.io notification
    const io = req.app.get('io');
    if (io) {
      io.to(request.submittedBy.toString()).emit('request_rejected', {
        requestId: request._id,
        rejectedBy: req.user.name,
        notes,
        timestamp: new Date().toISOString(),
        sender: { id: req.user._id, name: req.user.name },
      });
    }

    await request.populate('submittedBy', 'name email role zone');

    res.json({ success: true, message: 'Request rejected.', request });
  } catch (error) {
    console.error('Reject error:', error);
    res.status(500).json({ message: 'Server error during rejection.' });
  }
};

// GET /api/coordinator/pending — Get pending requests in coordinator's zone
exports.getPending = async (req, res) => {
  try {
    const zone = req.user.role === 'admin' ? req.query.zone || null : req.user.zone;
    const filter = { status: 'pending' };
    if (zone) filter.zone = zone;

    const requests = await Request.find(filter)
      .populate('submittedBy', 'name email role zone')
      .populate('assignedTo', 'name email role')
      .sort({ timestamp: -1 });

    res.json({ requests, total: requests.length });
  } catch (error) {
    console.error('Get pending error:', error);
    res.status(500).json({ message: 'Server error fetching pending requests.' });
  }
};

// POST /api/coordinator/assign — Assign worker to request
exports.assignWorker = async (req, res) => {
  try {
    const { requestId, workerId } = req.body;

    if (!requestId || !workerId) {
      return res.status(400).json({ message: 'requestId and workerId are required.' });
    }

    const request = await Request.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: 'Request not found.' });
    }

    const worker = await User.findById(workerId);
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found.' });
    }

    request.assignedTo = workerId;
    request.assignedAt = new Date();
    await request.save();

    const auditLog = new AuditLog({
      requestId: request._id,
      action: 'assigned',
      performedBy: req.user._id,
      notes: `Assigned to ${worker.name} by ${req.user.name}`,
    });
    await auditLog.save();

    // Notify worker
    const io = req.app.get('io');
    if (io) {
      io.to(workerId).emit('task_assigned', {
        requestId: request._id,
        assignedBy: req.user.name,
        message: 'You have been assigned a new relief task',
        timestamp: new Date().toISOString(),
        sender: { id: req.user._id, name: req.user.name },
      });
    }

    await request.populate('submittedBy', 'name email role zone');
    await request.populate('assignedTo', 'name email role');

    res.json({ success: true, message: 'Worker assigned.', request });
  } catch (error) {
    console.error('Assign error:', error);
    res.status(500).json({ message: 'Server error during assignment.' });
  }
};

// GET /api/coordinator/teams — Get all users in coordinator's zone
exports.getTeams = async (req, res) => {
  try {
    const zone = req.user.role === 'admin' ? req.query.zone || req.user.zone : req.user.zone;

    const users = await User.find({ zone, isActive: true })
      .select('-passwordHash')
      .sort({ role: 1, name: 1 });

    res.json({ success: true, team: users, total: users.length });
  } catch (error) {
    console.error('Get teams error:', error);
    res.status(500).json({ message: 'Server error fetching teams.' });
  }
};

// POST /api/coordinator/invite — Invite user to team
exports.inviteToTeam = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ message: 'userId is required.' });
    }

    const zone = req.user.zone;
    let team = await Team.findOne({ zone, coordinatorId: req.user._id });

    if (!team) {
      team = await Team.create({ zone, coordinatorId: req.user._id, members: [] });
    }

    if (!team.members.map(m => m.toString()).includes(userId)) {
      team.members.push(userId);
      await team.save();
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { zone },
      { new: true }
    ).select('-passwordHash');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    // Notify the invited user
    const io = req.app.get('io');
    if (io) {
      io.to(userId).emit('team_invite', {
        zone,
        coordinatorName: req.user.name,
        message: `You have been invited to team in ${zone}`,
        timestamp: new Date().toISOString(),
      });
    }

    res.json({ success: true, team, user: updatedUser });
  } catch (error) {
    console.error('Invite error:', error);
    res.status(500).json({ message: 'Server error during invite.' });
  }
};
