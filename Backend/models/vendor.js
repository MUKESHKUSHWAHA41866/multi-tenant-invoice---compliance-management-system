const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Vendor extends Model {}
Vendor.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  contactEmail: { type: DataTypes.STRING, allowNull: true },
  userId: { type: DataTypes.INTEGER, allowNull: true } // link to User (if vendor has a login)
}, {
  sequelize,
  modelName: 'vendor',
  timestamps: true
});

module.exports = Vendor;
