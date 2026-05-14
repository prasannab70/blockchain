const Chat = require('../models/Chat');

// GET /api/chat/:zone — Get last 50 messages for a zone
exports.getMessages = async (req, res) => {
  try {
    const { zone } = req.params;
    if (!zone) {
      return res.status(400).json({ message: 'Zone parameter is required.' });
    }

    const messages = await Chat.find({ zone })
      .sort({ timestamp: -1 })
      .limit(50);

    // Reverse to show oldest first
    res.json({ success: true, messages: messages.reverse() });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Server error fetching messages.' });
  }
};
