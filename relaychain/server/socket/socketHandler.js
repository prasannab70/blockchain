const jwt = require('jsonwebtoken');
const Chat = require('../models/Chat');
const User = require('../models/User');

module.exports = function socketHandler(io) {
  // Authentication middleware — verify JWT on every connection
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error('Authentication required'));
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Load full user data for zone info
      const user = await User.findById(decoded.userId).select('-passwordHash');
      if (!user) return next(new Error('User not found'));

      socket.user = {
        id: user._id.toString(),
        userId: user._id.toString(),
        name: user.name,
        role: user.role,
        zone: user.zone,
      };
      next();
    } catch (err) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const { id, name, role, zone } = socket.user;
    console.log(`Socket connected: ${name} (${role}) [${zone}]`);

    // Auto-join personal room for direct notifications
    socket.join(id);

    // Auto-join zone room
    if (zone) {
      socket.join(zone);
    }

    // Join a specific zone room
    socket.on('join_zone', (zoneToJoin) => {
      socket.join(zoneToJoin);
      console.log(`${name} joined zone: ${zoneToJoin}`);
    });

    socket.on('join_room', ({ zone: roomZone }) => {
      if (roomZone) {
        socket.join(roomZone);
        console.log(`${name} joined room: ${roomZone}`);
      }
    });

    // Chat: send_message — save to DB and broadcast to zone
    socket.on('send_message', async (data) => {
      try {
        const { message, zone: msgZone } = data;
        if (!socket.user || !message || !msgZone) return;

        // Save to database
        const chat = await Chat.create({
          zone: msgZone,
          senderId: socket.user.id,
          senderName: socket.user.name,
          senderRole: socket.user.role,
          message: message.trim(),
          timestamp: new Date(),
        });

        // Broadcast to everyone in the zone room INCLUDING sender
        io.to(msgZone).emit('receive_message', {
          _id: chat._id,
          senderName: socket.user.name,
          senderRole: socket.user.role,
          senderId: socket.user.id,
          message: chat.message,
          timestamp: chat.timestamp,
        });
      } catch (err) {
        console.error('Chat send_message error:', err.message);
      }
    });

    // Relay events for request updates
    socket.on('new_request', (data) => {
      const reqZone = data.zone || data.request?.zone;
      if (reqZone) {
        socket.to(reqZone).emit('new_request', {
          ...data,
          timestamp: new Date().toISOString(),
          sender: { id, name },
        });
      }
    });

    socket.on('request_verified', (data) => {
      if (data.submitterId) {
        io.to(data.submitterId).emit('request_verified', {
          ...data,
          timestamp: new Date().toISOString(),
          sender: { id, name },
        });
      }
    });

    socket.on('request_rejected', (data) => {
      if (data.submitterId) {
        io.to(data.submitterId).emit('request_rejected', {
          ...data,
          timestamp: new Date().toISOString(),
          sender: { id, name },
        });
      }
    });

    socket.on('admin_broadcast', (data) => {
      io.emit('admin_broadcast', {
        ...data,
        timestamp: new Date().toISOString(),
        sender: { id, name },
      });
    });

    socket.on('emergency_alert', (data) => {
      io.emit('emergency_alert', {
        ...data,
        timestamp: new Date().toISOString(),
        sender: { id, name },
      });
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${name} (${role})`);
    });
  });
};
