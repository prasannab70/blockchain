const router = require('express').Router();
const { getAlerts, acknowledgeAlert } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

// All authenticated users can view alerts
router.get('/', getAlerts);
router.post('/:id/acknowledge', acknowledgeAlert);

module.exports = router;
