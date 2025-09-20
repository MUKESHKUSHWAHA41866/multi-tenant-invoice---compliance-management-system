// const { Document, Vendor, AuditorAssignment } = require('../models');
// const path = require('path');
// const fs = require('fs');
// const nodemailer = require('nodemailer');
// require('dotenv').config();
// const mime = require('mime-types');

// const transporter = nodemailer.createTransport({
//   host: process.env.MAIL_HOST,
//   port: Number(process.env.MAIL_PORT) || 587,
//   auth: {
//     user: process.env.MAIL_USER,
//     pass: process.env.MAIL_PASS
//   }
// });

// // Upload handled by multer in routes
// async function uploadDocument(req, res) {
//   const file = req.file;
//   const { category, vendorId } = req.body;
//   if (!file) return res.status(400).json({ message: 'No file uploaded' });

//   // If vendor role, ensure vendorId matches token vendorId
//   const vendorIdToUse = vendorId ? Number(vendorId) : (req.user.vendorId || null);
//   if (!vendorIdToUse) return res.status(400).json({ message: 'Missing vendorId' });

//   const doc = await Document.create({
//     vendorId: vendorIdToUse,
//     category: category || 'invoice',
//     filename: file.filename,
//     originalname: file.originalname,
//     status: 'uploaded'
//   });

//   res.json({ doc });
// }

// async function listDocumentsForVendor(req, res) {
//   const vendorId = req.params.vendorId || req.user.vendorId;
//   const docs = await Document.findAll({ where: { vendorId } });
//   res.json({ docs });
// }

// async function downloadDocument(req, res) {
//   const docId = req.params.id;
//   const doc = await Document.findByPk(docId);
//   if (!doc) return res.status(404).json({ message: 'Not found' });
//   const filePath = path.join(__dirname, '..', 'uploads', doc.filename);
//   res.download(filePath, doc.originalname);
// }
 

// async function printDocumentView(req, res) {
//   try {
//     const docId = req.params.id;
//     const doc = await Document.findByPk(docId, { include: ['vendor'] });
//     if (!doc) return res.status(404).send('Not found');

//     const filePath = path.join(__dirname, '..', 'uploads', doc.filename);

//     // if file doesn't exist:
//     if (!fs.existsSync(filePath)) return res.status(404).send('File not found');

//     const mimeType = mime.lookup(filePath) || 'application/octet-stream';

//     // If PDF, stream it inline for the browser to open as PDF (preferred)
//     if (mimeType === 'application/pdf') {
//       res.setHeader('Content-Type', 'application/pdf');
//       res.setHeader('Content-Disposition', `inline; filename="${doc.originalname}"`);
//       const stream = fs.createReadStream(filePath);
//       return stream.pipe(res);
//     }

//     // For images/others: embed as base64 data URI inside the HTML
//     const fileBuffer = fs.readFileSync(filePath);
//     const base64 = fileBuffer.toString('base64');
//     const dataUri = `data:${mimeType};base64,${base64}`;

//     // Build HTML that includes the embedded image and metadata
//     const title = doc.originalname || `Document ${doc.id}`;
//     const vendorName = doc.vendor ? doc.vendor.name : 'Unknown vendor';
//     const uploadedAt = doc.createdAt ? new Date(doc.createdAt).toString() : '';

//     const html = `
//       <!doctype html>
//       <html>
//         <head>
//           <meta charset="utf-8"/>
//           <title>${title}</title>
//           <style>
//             body { font-family: Arial, Helvetica, sans-serif; margin: 24px; color: #111; }
//             .meta { margin-bottom: 18px; color: #444; }
//             .title { font-size: 24px; font-weight: 700; margin-bottom: 8px; }
//             .img-wrap { margin-top: 20px; border-top: 1px solid #eee; padding-top: 12px; }
//             img { max-width: 100%; height: auto; display:block; margin: 0 auto; }
//             .small { color:#666; font-size: 13px; margin-top:8px; }
//           </style>
//         </head>
//         <body>
//           <div class="title">${title}</div>
//           <div class="meta">
//             <div><strong>Vendor:</strong> ${escapeHtml(vendorName)}</div>
//             <div class="small"><strong>Status:</strong> ${escapeHtml(doc.status || 'n/a')}</div>
//             <div class="small"><strong>Uploaded at:</strong> ${escapeHtml(uploadedAt)}</div>
//           </div>

//           <div class="img-wrap">
//             <img src="${dataUri}" alt="${escapeHtml(title)}" />
//             <div class="small">File: ${escapeHtml(doc.originalname)}</div>
//           </div>

//           <script>
//             // Delay print slightly so image renders
//             window.onload = function(){ setTimeout(()=>{ window.print(); }, 300); }
//           </script>
//         </body>
//       </html>
//     `;

//     res.setHeader('Content-Type', 'text/html; charset=utf-8');
//     res.send(html);
//   } catch (err) {
//     console.error('printDocumentView error', err);
//     res.status(500).send('Server error');
//   }
// }

// // small helper to escape HTML
// function escapeHtml(str) {
//   if (!str) return '';
//   return String(str)
//     .replace(/&/g, '&amp;')
//     .replace(/</g,'&lt;')
//     .replace(/>/g,'&gt;')
//     .replace(/"/g,'&quot;')
//     .replace(/'/g,'&#39;');
// }


// async function sendReminder(req, res) {
//   const { vendorId, message } = req.body;
//   if (!vendorId) return res.status(400).json({ message: 'Missing vendorId' });
//   // Find vendor contact
//   const vendor = await Vendor.findByPk(vendorId);
//   if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

//   // send email
//   if (!process.env.MAIL_HOST) {
//     // fallback: just log
//     console.log(`Reminder to ${vendor.contactEmail}: ${message}`);
//     return res.json({ ok: true, info: 'Mail not configured; logged to console' });
//   }

//   const info = await transporter.sendMail({
//     from: process.env.MAIL_USER,
//     to: vendor.contactEmail,
//     subject: 'Reminder from Auditor',
//     text: message || 'Please address the required documents.'
//   });

//   res.json({ ok: true, info });
// }

// async function listAllDocuments(req, res) {
//   const docs = await Document.findAll({ order: [['createdAt','DESC']], include: ['vendor'] });
//   res.json({ docs });
// }


// async function updateDocumentStatus(req, res) {
//   const { id } = req.params;
//   const { status } = req.body;
//   const doc = await Document.findByPk(id);
//   if (!doc) return res.status(404).json({ message: 'Document not found' });
//   doc.status = status;
//   await doc.save();
//   res.json({ doc });
// }

// module.exports = { uploadDocument, listDocumentsForVendor, downloadDocument, printDocumentView, sendReminder , listAllDocuments, updateDocumentStatus };



















// backend/controllers/documentController.js
const { Document, Vendor } = require('../models');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');
const nodemailer = require('nodemailer');
require('dotenv').config();
const mime = require('mime-types');

// nodemailer transporter (unchanged - still optional)
const transporter = (process.env.MAIL_HOST && process.env.MAIL_USER && process.env.MAIL_PASS) ? 
  require('nodemailer').createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 587,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    }
  }) : null;

/**
 * Upload document -> Cloudinary (resource_type: 'auto' handles images/pdf/etc.)
 * Expect multer memory storage (req.file.buffer exists)
 */
async function uploadDocument(req, res) {
  try {
    const file = req.file;
    const { category, vendorId } = req.body;
    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const vendorIdToUse = vendorId ? Number(vendorId) : (req.user.vendorId || null);
    if (!vendorIdToUse) return res.status(400).json({ message: 'Missing vendorId' });

    // Cloudinary upload stream (no disk)
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'invoice_manager', resource_type: 'auto' },
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      );
      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });

    // Save document record; store Cloudinary URL and public_id in meta
    const doc = await Document.create({
      vendorId: vendorIdToUse,
      category: category || 'invoice',
      filename: uploadResult.public_id, // Cloudinary public id
      originalname: file.originalname,
      status: 'uploaded',
      meta: {
        url: uploadResult.secure_url,
        resource_type: uploadResult.resource_type,
        format: uploadResult.format,
        bytes: uploadResult.bytes,
        public_id: uploadResult.public_id
      }
    });

    return res.json({ doc });
  } catch (err) {
    console.error('uploadDocument error', err);
    return res.status(500).json({ message: 'Upload failed' });
  }
}

/**
 * List docs for vendor
 */
async function listDocumentsForVendor(req, res) {
  const vendorId = req.params.vendorId || req.user.vendorId;
  const docs = await Document.findAll({ where: { vendorId } });
  res.json({ docs });
}

/**
 * Download document:
 * Option A: redirect to Cloudinary secure_url (fast and simple). This makes the URL visible
 * Option B: stream via backend (if you want to keep URLs private) - here we do redirect by default.
 */
async function downloadDocument(req, res) {
  try {
    const docId = req.params.id;
    const doc = await Document.findByPk(docId);
    if (!doc) return res.status(404).json({ message: 'Not found' });

    // If we stored meta.url (Cloudinary) use it
    const url = doc.meta?.url;
    if (url) {
      // Option: if you want the browser to download as attachment, redirect to a signed/presigned URL.
      // For now, redirecting to the Cloudinary URL (which will open/display or download depending on resource).
      return res.redirect(url);
    }

    // Fallback: if no meta.url (older records), return 404
    return res.status(404).json({ message: 'File URL not available' });
  } catch (err) {
    console.error('downloadDocument error', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

/**
 * Print view:
 * - If file is PDF, redirect to pdf URL (Cloudinary) or stream content inline.
 * - If image: build simple HTML referencing the Cloudinary URL (no embedding), so print preview shows the image.
 */
async function printDocumentView(req, res) {
  try {
    const docId = req.params.id;
    const doc = await Document.findByPk(docId, { include: ['vendor'] });
    if (!doc) return res.status(404).send('Not found');

    const url = doc.meta?.url;
    const vendorName = doc.vendor ? doc.vendor.name : 'Unknown vendor';
    const title = doc.originalname || `Document ${doc.id}`;

    if (!url) return res.status(404).send('File not available');

    // If the resource is a PDF (cloudinary resource_type often 'raw' or 'auto' with format 'pdf')
    if ((doc.meta.resource_type === 'raw' || doc.meta.resource_type === 'auto') && (doc.meta.format === 'pdf' || /\.(pdf)$/i.test(url))) {
      // simply redirect to the PDF URL (browser will show PDF and user can print)
      return res.redirect(url);
    }

    // Build HTML page referencing the Cloudinary URL for images/other types
    const html = `
      <!doctype html><html><head><meta charset="utf-8">
      <title>${escapeHtml(title)}</title>
      <style>body{font-family:Arial;padding:20px;color:#222} .meta{margin-bottom:12px;color:#444} img{max-width:100%;height:auto;display:block;margin:10px auto}</style>
      </head><body>
        <h2>${escapeHtml(title)}</h2>
        <div class="meta"><strong>Vendor:</strong> ${escapeHtml(vendorName)} <br/><strong>Status:</strong> ${escapeHtml(doc.status || '')}</div>
        <div class="content"><img src="${url}" alt="${escapeHtml(title)}"/></div>
        <script>window.onload =()=>{ setTimeout(()=>window.print(),250); }</script>
      </body></html>
    `;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  } catch (err) {
    console.error('printDocumentView error', err);
    res.status(500).send('Server error');
  }
}

/**
 * Send reminder - robust: log if no SMTP configured or try to send email
 */

async function sendReminder(req, res) {
  try {
    const { vendorId, message } = req.body;
    if (!vendorId) return res.status(400).json({ message: 'Missing vendorId' });

    const vendor = await Vendor.findByPk(vendorId);
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

    const subject = `Reminder from InvoiceManager`;
    const text = message || 'Please address the required documents.';

    if (!transporter) {
      console.log(`[REMINDER - DEV] To: ${vendor.contactEmail} | Subject: ${subject} | Message: ${text}`);
      return res.json({ ok: true, info: 'Mail not configured; logged to server console (dev fallback)' });
    }

    try {
      const info = await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.MAIL_USER,
        to: vendor.contactEmail,
        subject,
        text
      });
      // For nodemailer test accounts you can get preview URL with getTestMessageUrl(info)
      return res.json({ ok: true, info });
    } catch (sendErr) {
      console.error('sendReminder sendMail error:', sendErr);
      return res.status(500).json({ message: 'Failed to send email (smtp error)' });
    }
  } catch (err) {
    console.error('sendReminder error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

async function listAllDocuments(req, res) {
  const docs = await Document.findAll({ order: [['createdAt','DESC']], include: ['vendor'] });
  res.json({ docs });
}

async function updateDocumentStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  const doc = await Document.findByPk(id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });
  doc.status = status;
  await doc.save();
  res.json({ doc });
}

// small helper to escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}

module.exports = {
  uploadDocument,
  listDocumentsForVendor,
  downloadDocument,
  printDocumentView,
  sendReminder,
  listAllDocuments,
  updateDocumentStatus
};
