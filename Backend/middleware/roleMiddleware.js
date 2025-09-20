function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Not authenticated' });
    if (!allowedRoles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden: role' });
    next();
  };
}

// Ensure vendor can only access their own vendorId resources.
async function tenantGuard(req, res, next) {
  const role = req.user.role;
  // If admin -> allow
  if (role === 'admin') return next();

  // For vendor: ensure route has vendorId param or request body vendorId equals req.user.vendorId
  if (role === 'vendor') {
    const vendorIdParam = req.params.vendorId || req.body.vendorId || req.body.vendor?.id;
    if (vendorIdParam && Number(vendorIdParam) !== req.user.vendorId) {
      return res.status(403).json({ message: 'Vendors can only access their own data' });
    }
    return next();
  }

  // For auditor: allow only if auditor is assigned to the vendor being requested
  if (role === 'auditor') {
    const { AuditorAssignment, Vendor } = require('../models');
    const vendorId = req.params.vendorId || req.body.vendorId || req.query.vendorId;
    if (!vendorId) return res.status(400).json({ message: 'Missing vendorId' });
    const assignment = await AuditorAssignment.findOne({
      where: { auditorId: req.user.userId, vendorId }
    });
    if (!assignment) return res.status(403).json({ message: 'Auditor not assigned to this vendor' });
    return next();
  }

  next();
}

module.exports = { requireRole, tenantGuard };
