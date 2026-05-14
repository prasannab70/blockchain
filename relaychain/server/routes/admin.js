const router = require('express').Router();
const { getStats, getUsers, toggleUser, broadcast, getAuditLog, exportCSV } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleGuard = require('../middleware/roleMiddleware');

router.use(authMiddleware);
router.use(roleGuard('admin'));

router.get('/stats', getStats);
router.get('/users', getUsers);
router.patch('/users/:id/toggle', toggleUser);
router.post('/broadcast', broadcast);
router.get('/auditlog', getAuditLog);
router.get('/export', exportCSV);

module.exports = router;
