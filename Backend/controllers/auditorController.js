// backend/controllers/auditorController.js
const { AuditorAssignment, Vendor, Document } = require('../models');

async function listAssignedVendors(req, res) {
  try {
    const auditorId = req.user.userId;
    const assignments = await AuditorAssignment.findAll({ where: { auditorId } });
    const vendorIds = assignments.map(a => a.vendorId);
    const vendors = await Vendor.findAll({ where: { id: vendorIds } });
    res.json({ vendors });
  } catch (err) {
    console.error('listAssignedVendors error', err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function getVendorDocuments(req, res) {
  try {
    const vendorId = req.params.vendorId;
    const docs = await Document.findAll({ where: { vendorId } });
    res.json({ docs });
  } catch (err) {
    console.error('getVendorDocuments error', err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { listAssignedVendors, getVendorDocuments };
