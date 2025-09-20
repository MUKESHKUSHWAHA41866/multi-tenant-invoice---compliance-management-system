 


// backend/routes/documents.js
const express = require('express');
const multer = require('multer');
const auth = require('../middleware/authMiddleware');
const { requireRole, tenantGuard } = require('../middleware/roleMiddleware');
const {
  uploadDocument,
  listDocumentsForVendor,
  downloadDocument,
  printDocumentView,
  sendReminder,
  listAllDocuments,
  updateDocumentStatus
} = require('../controllers/documentController');

const upload = multer(); // memory storage: req.file.buffer is available
const router = express.Router();

router.use(auth);

// Upload: admins and vendors
router.post('/upload', upload.single('file'), requireRole('admin','vendor'), uploadDocument);

// List docs for vendor
router.get('/vendor/:vendorId', requireRole('admin','auditor','vendor'), tenantGuard, listDocumentsForVendor);

// Download doc - redirects to cloudinary url
router.get('/:id/download', requireRole('admin','auditor','vendor'), downloadDocument);

// Printable view
router.get('/:id/print', requireRole('admin','auditor','vendor'), printDocumentView);

// Send reminder (auditor)
router.post('/reminder', requireRole('auditor'), sendReminder);

router.get('/all', requireRole('admin'), listAllDocuments);

router.patch('/:id/status', requireRole('admin','auditor'), tenantGuard, updateDocumentStatus);

module.exports = router;

