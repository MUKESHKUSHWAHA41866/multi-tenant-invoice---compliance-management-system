const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class AuditorAssignment extends Model {}
AuditorAssignment.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  auditorId: { type: DataTypes.INTEGER, allowNull: false },
  vendorId: { type: DataTypes.INTEGER, allowNull: false }
}, {
  sequelize,
  modelName: 'auditorAssignment',
  timestamps: true
});

module.exports = AuditorAssignment;
