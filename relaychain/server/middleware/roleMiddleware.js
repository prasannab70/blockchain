/**
 * Role guard factory function.
 * Returns middleware that checks if req.user.role is in the allowed roles.
 * Usage: roleGuard('coordinator', 'admin')
 */
const roleGuard = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Forbidden. Required role(s): ${roles.join(', ')}. Your role: ${req.user.role}`,
      });
    }

    next();
  };
};

module.exports = roleGuard;
