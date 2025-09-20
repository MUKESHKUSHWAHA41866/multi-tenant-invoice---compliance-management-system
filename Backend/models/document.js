const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Document extends Model {}
Document.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  vendorId: { type: DataTypes.INTEGER, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false }, // invoice, report, certificate...
  filename: { type: DataTypes.STRING, allowNull: false },
  originalname: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'uploaded' }, // uploaded, reviewed, approved
  meta: { type: DataTypes.JSONB, allowNull: true }
}, {
  sequelize,
  modelName: 'document',
  timestamps: true
});

module.exports = Document;
