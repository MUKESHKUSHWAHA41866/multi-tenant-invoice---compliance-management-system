// Seed admin, a sample auditor and vendor
// const bcrypt = require('bcrypt');
// const { sequelize, User, Vendor } = require('./models');
// require('dotenv').config();

// async function seed() {
//   await sequelize.sync({ force: true });

//   const adminPassword = await bcrypt.hash('AdminPass123!', 10);
//   const admin = await User.create({ fullName: 'System Admin', email: 'admin@example.com', passwordHash: adminPassword, role: 'admin' });
//   console.log('Admin created: admin@example.com / AdminPass123!');

//   const audPass = await bcrypt.hash('AuditorPass123!', 10);
//   const auditor = await User.create({ fullName: 'Alice Auditor', email: 'auditor@example.com', passwordHash: audPass, role: 'auditor' });
//   console.log('Auditor created: auditor@example.com / AuditorPass123!');

//   const vendorUserPass = await bcrypt.hash('VendorPass123!', 10);
//   const vendorUser = await User.create({ fullName: 'Vendor User', email: 'vendoruser@example.com', passwordHash: vendorUserPass, role: 'vendor' });
//   const vendor = await Vendor.create({ name: 'ACME Supplies', contactEmail: 'vendor@example.com', userId: vendorUser.id });

//   console.log('Vendor user created: vendoruser@example.com / VendorPass123!');
//   console.log('Vendor created: ACME Supplies');

//   process.exit(0);
// }

// seed().catch(e => { console.error(e); process.exit(1); });







// backend/seed.js
const bcrypt = require('bcrypt');
const { sequelize, User, Vendor } = require('./models'); // adjust path if needed
require('dotenv').config();

async function seed() {
  // WARNING: force: true drops tables. Remove or set to false in production.
  await sequelize.sync({ force: true });
  console.log('Database synced (force: true) — all data dropped and recreated.');

  // Create Admin
  const adminPlain = 'admin123';
  const adminHash = await bcrypt.hash(adminPlain, 10);
  const admin = await User.create({
    fullName: 'System Admin',
    email: 'admin@test.com',
    passwordHash: adminHash,
    role: 'admin'
  });
  console.log(`Admin created: admin@test.com / ${adminPlain}`);

  // Create Auditor
  const audPlain = 'auditor123';
  const audHash = await bcrypt.hash(audPlain, 10);
  const auditor = await User.create({
    fullName: 'Default Auditor',
    email: 'auditor@test.com',
    passwordHash: audHash,
    role: 'auditor'
  });
  console.log(`Auditor created: auditor@test.com / ${audPlain}`);

  // (Optional) Create a vendor and linked vendor user for demo
  const vendorUserPlain = 'vendor123';
  const vendorUserHash = await bcrypt.hash(vendorUserPlain, 10);
  const vendorUser = await User.create({
    fullName: 'Vendor Demo User',
    email: 'vendor@test.com',
    passwordHash: vendorUserHash,
    role: 'vendor'
  });

  const vendor = await Vendor.create({
    name: 'Demo Vendor Co',
    contactEmail: 'vendor-contact@test.com',
    userId: vendorUser.id
  });

  console.log(`Vendor user created: vendor@test.com / ${vendorUserPlain}`);
  console.log(`Vendor created: ${vendor.name} (id=${vendor.id})`);

  console.log('Seeding complete.');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
