const bcrypt = require("bcrypt");
const { User, Vendor, AuditorAssignment } = require("../models");

async function createAuditor(req, res) {
  const { fullName, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({
    fullName,
    email,
    passwordHash: hash,
    role: "auditor",
  });
  res.json({
    user: { id: user.id, 
      fullName: user.fullName, 
      email: user.email },
  });
}

async function createVendor(req, res) {
  const { name, 
    contactEmail,
     fullName, 
     email, 
     password } = req.body;

  let user = null;
  if (email && password && fullName) {
    const bcrypt = require("bcrypt");
    const passwordHash = await bcrypt.hash(password, 10);
    user = await User.create({ fullName, email, passwordHash, role: "vendor" });
  }

  const vendor = await Vendor.create({
    name,
    contactEmail,
    userId: user ? user.id : null,
  });
  res.json({ vendor });
}
async function assignVendorToAuditor(req, res) {
  const { vendorId, auditorId } = req.body;
  if (!vendorId || !auditorId)
    return res
      .status(400)
      .json({ message: "vendorId and auditorId are required" });

  // check both exist
  const vendor = await Vendor.findByPk(vendorId);
  const auditor = await User.findByPk(auditorId);
  if (!vendor) return res.status(404).json({ message: "Vendor not found" });
  if (!auditor || auditor.role !== "auditor")
    return res.status(400).json({ message: "Auditor not found or invalid" });

  const existing = await AuditorAssignment.findOne({
    where: { vendorId, auditorId },
  });
  if (existing)
    return res.status(409).json({ message: "Assignment already exists" });

  const entry = await AuditorAssignment.create({ auditorId, vendorId });
  res.json({ assigned: entry });
}

// NEW - list all vendors
async function listVendors(req, res) {
  const vendors = await Vendor.findAll({ order: [["createdAt", "DESC"]] });
  res.json({ vendors });
}

// NEW - list all auditors (users with role = 'auditor')
async function listAuditors(req, res) {
  const auditors = await User.findAll({
    where: { role: "auditor" },
    attributes: ["id", "fullName", "email"],
    order: [["fullName", "ASC"]],
  });
  res.json({ auditors });
}

// list assignments
async function listAssignments(req, res) {
  const assignments = await AuditorAssignment.findAll({
    order: [["createdAt", "DESC"]],
  });
  res.json({ assignments });
}

// remove assignment by id
async function removeAssignment(req, res) {
  const { id } = req.params;
  const found = await AuditorAssignment.findByPk(id);
  if (!found) return res.status(404).json({ message: "Assignment not found" });
  await found.destroy();
  res.json({ ok: true });
}

module.exports = {
  createAuditor,
  createVendor,
  assignVendorToAuditor,
  listVendors,
  listAuditors,
  listAssignments,
  removeAssignment,
};
