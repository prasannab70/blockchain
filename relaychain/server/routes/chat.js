const router = require('express').Router();
const { getMessages } = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

// Get last 50 messages for a zone
router.get('/:zone', getMessages);

module.exports = router;
