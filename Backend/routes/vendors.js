const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { requireRole, tenantGuard } = require('../middleware/roleMiddleware');
const { listMyVendor, getVendor } = require('../controllers/vendorController');

router.use(auth);
router.get('/me', requireRole('vendor'), listMyVendor);
router.get('/:vendorId', requireRole('admin','auditor'), tenantGuard, getVendor);

module.exports = router;
