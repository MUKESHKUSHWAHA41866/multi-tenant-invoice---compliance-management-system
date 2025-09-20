const express = require('express');
require('dotenv').config();
const cors = require('cors');
const { sequelize, User, Vendor } = require('./models');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const vendorRoutes = require('./routes/vendors');
const docRoutes = require('./routes/documents');
const auditorRoutes = require('./routes/auditors');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// create uploads folder if not exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/documents', docRoutes);
app.use('/api/auditors', auditorRoutes);

// health
app.use((err, req, res, next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ message: 'Internal server error' });
});
app.get('/api/health', (req, res) => res.json({ ok: true }));

// sync DB and start
(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    // sync models
    await sequelize.sync({ alter: true }); // alter for dev, use migrations for prod
    // start
    app.listen(PORT, () => {
      console.log('Server running on port', PORT);
    });
  } catch (err) {
    console.error('Unable to start server', err);
  }
})();
