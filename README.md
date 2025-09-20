# 📑 InvoiceManager

A full-stack **Vendor–Auditor–Admin** workflow system built with **React + Tailwind (Frontend)** and **Node.js + Express + PostgreSQL (Backend)**.  
It supports vendor onboarding, document uploads, auditor review, admin oversight, and reminders via email.

---

## 🚀 Tech Stack

**Frontend**
- ⚛️ React (Vite)
- 🎨 TailwindCSS
- 🔒 Context API for Auth
- Axios for API calls

**Backend**
- 🟢 Node.js + Express
- 🗄️ PostgreSQL (via Sequelize ORM)
- 🔑 JWT Authentication
- 📧 Nodemailer (Email Reminders)
- ☁️ Cloudinary (File storage in production)

**Deployment**
- 🌐 Frontend: [Vercel](https://vercel.com/)
- ⚡ Backend: [Render](https://render.com/) / [Vercel Serverless]
- 🛢️ Database: Managed PostgreSQL (Supabase / Railway / Render)

---

## ⚙️ Setup & Run Instructions (Local)

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/InvoiceManager.git
cd InvoiceManager


2. Setup Backend
cd Backend
npm install


Copy .env.example → .env and set variables:

DATABASE_URL=postgres://postgres:password@localhost:5432/invoicedb
JWT_SECRET=supersecretkey
MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_USER=your@email.com
MAIL_PASS=yourpassword
CLOUDINARY_CLOUD_NAME=xxxx
CLOUDINARY_API_KEY=xxxx
CLOUDINARY_API_SECRET=xxxx


Run DB migrations & seed data:

node seed.js


Start backend:

npm run dev   # or npm start


API will run on http://localhost:4000/api
.

3. Setup Frontend
cd ../Frontend
npm install


Create .env:

VITE_API_BASE=http://localhost:4000/api


Run frontend:

npm run dev


Frontend will run on http://localhost:5173
.

👤 Test Credentials

Use these accounts to login (already seeded in DB):

🔑 Admin

Email: admin@test.com

Password: admin123

🔎 Auditor

Email: auditor@test.com

Password: auditor123

📦 Vendor

Email: vendoruser@example.com

Password: VendorPass123!

🌍 Hosted URLs

Frontend: https://invoice-manager-frontend.vercel.app

Backend API: https://invoice-manager-backend.vercel.app/api

Database: Managed PostgreSQL (Supabase / Render / Railway)

✨ Features

Admin:

Onboard Vendors & Auditors

Assign Vendors to Auditors

Review / Approve vendor documents

Auditor:

See assigned vendors

Review documents

Send reminders

Vendor:

Upload documents (Invoice, Report, Certificate, Agreement)

View & download own documents

📝 License

This project is licensed under the MIT License.


---

👉 You can save this as **`README.md`** at the root of your repo.  
I left placeholders for hosted **Frontend** and **Backend** URLs — you’ll replace them after deploying.  

Do you also want me to **add screenshots of each dashboard (Admin, Auditor, Vendor)** in the README (for GitHub 
