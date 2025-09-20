const { Vendor, Document } = require('../models');

async function listMyVendor(req, res) {
  const { vendorId } = req.user;
  if (!vendorId) return res.status(400).json({ message: 'No vendor profile' });
  const vendor = await Vendor.findByPk(vendorId, { include: ['documents'] });
  res.json({ vendor });
}

async function getVendor(req, res) {
  const vendorId = req.params.vendorId;
  const vendor = await Vendor.findByPk(vendorId, { include: ['documents'] });
  res.json({ vendor });
}

module.exports = { listMyVendor, getVendor };
