const router = require('express').Router();
const { verifyRequest, rejectRequest, getPending, assignWorker, getTeams, inviteToTeam } = require('../controllers/coordinatorController');
const authMiddleware = require('../middleware/authMiddleware');
const roleGuard = require('../middleware/roleMiddleware');

router.use(authMiddleware);
router.use(roleGuard('coordinator', 'admin'));

router.get('/pending', getPending);
router.post('/verify/:id', verifyRequest);
router.post('/reject/:id', rejectRequest);
router.post('/assign', assignWorker);
router.get('/teams', getTeams);
router.post('/invite', inviteToTeam);

module.exports = router;
