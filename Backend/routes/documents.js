// const express = require('express');
// const multer = require('multer');
// const path = require('path');
// const auth = require('../middleware/authMiddleware');
// const { requireRole, tenantGuard } = require('../middleware/roleMiddleware');
// const { uploadDocument, listDocumentsForVendor, downloadDocument, printDocumentView, sendReminder,listAllDocuments, updateDocumentStatus } = require('../controllers/documentController');

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.join(__dirname, '..', 'uploads'));
//   },
//   filename: function (req, file, cb) {
//     const timestamp = Date.now();
//     cb(null, `${timestamp}-${file.originalname.replace(/\s/g,'_')}`);
//   }
// });
// const upload = multer({ storage });

// const router = express.Router();

// router.use(auth);

// // Upload: vendors and admins can upload (auditors typically won't upload for vendor)
// router.post('/upload', upload.single('file'), requireRole('admin','vendor'), uploadDocument);

// // List docs for vendor (auditor/admin/vendor)
// router.get('/vendor/:vendorId', requireRole('admin','auditor','vendor'), tenantGuard, listDocumentsForVendor);

// // Download doc
// router.get('/:id/download', requireRole('admin','auditor','vendor'), downloadDocument);

// // Printable view
// router.get('/:id/print', requireRole('admin','auditor','vendor'), printDocumentView);

// // Send reminder (auditor)
// router.post('/reminder', requireRole('auditor'), sendReminder);

// router.get('/all', requireRole('admin'), listAllDocuments);

// router.patch('/:id/status', requireRole('admin','auditor'), tenantGuard, updateDocumentStatus);


// module.exports = router;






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

