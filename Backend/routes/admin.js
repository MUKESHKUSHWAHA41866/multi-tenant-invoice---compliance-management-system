const express = require('express');
const router = express.Router();
const { createAuditor, createVendor, assignVendorToAuditor,listVendors,listAuditors,listAssignments, removeAssignment } = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

router.use(auth);
router.post('/auditors', requireRole('admin'), createAuditor);
router.post('/vendors', requireRole('admin'), createVendor);
router.post('/assign', requireRole('admin'), assignVendorToAuditor);

// NEW GET endpoints for frontend selects
router.get('/vendors', requireRole('admin'), listVendors);
router.get('/auditors', requireRole('admin'), listAuditors);

router.get('/assignments', requireRole('admin'), listAssignments);
router.delete('/assignments/:id', requireRole('admin'), removeAssignment);


module.exports = router;
