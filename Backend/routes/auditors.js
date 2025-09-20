// backend/routes/auditors.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const { listAssignedVendors, getVendorDocuments } = require('../controllers/auditorController');

router.use(auth);

// Auditor can list vendors assigned to them
router.get('/assigned', requireRole('auditor'), listAssignedVendors);

// Auditor can view documents of a specific assigned vendor (tenantGuard optional)
router.get('/:vendorId/documents', requireRole('auditor'), getVendorDocuments);

module.exports = router;
