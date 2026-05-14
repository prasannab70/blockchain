const router = require('express').Router();
const { createRequest, getRequests, getRequest, updateStatus, syncRequests } = require('../controllers/requestController');
const authMiddleware = require('../middleware/authMiddleware');
const roleGuard = require('../middleware/roleMiddleware');

router.use(authMiddleware);

router.post('/sync', syncRequests);
router.post('/', createRequest);
router.get('/', getRequests);
router.get('/:id', getRequest);
router.patch('/:id/status', roleGuard('coordinator', 'admin'), updateStatus);

module.exports = router;
