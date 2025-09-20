const sequelize = require('../config/db');
const User = require('./user');
const Vendor = require('./vendor');
const AuditorAssignment = require('./auditorAssignment');
const Document = require('./document');

// Associations
User.hasOne(Vendor, { foreignKey: 'userId', as: 'vendorProfile' });
Vendor.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// AuditorAssignment: many-to-many between User (auditor) and Vendor
User.belongsToMany(Vendor, { through: AuditorAssignment, as: 'assignedVendors', foreignKey: 'auditorId' });
Vendor.belongsToMany(User, { through: AuditorAssignment, as: 'auditors', foreignKey: 'vendorId' });

// Documents linked to vendor
Vendor.hasMany(Document, { foreignKey: 'vendorId', as: 'documents' });
Document.belongsTo(Vendor, { foreignKey: 'vendorId', as: 'vendor' });

module.exports = {
  sequelize,
  User,
  Vendor,
  AuditorAssignment,
  Document
};
