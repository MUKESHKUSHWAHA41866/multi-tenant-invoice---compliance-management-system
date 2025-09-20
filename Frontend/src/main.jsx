// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )



import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AuditorDashboard from './pages/AuditorDashboard';
import VendorDashboard from './pages/VendorDashboard';
import VendorOnboard from './pages/VendorOnboard';
import AuditorOnboard from './pages/AuditorOnboard';
import AssignVendor from './pages/AssignVendor';
import './index.css';

function PrivateRoute({ children, roles }) {
  const { user } = React.useContext(AuthContext);
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <div className="p-4">Unauthorized</div>;
  return children;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><DashboardRouter /></PrivateRoute>} />
          <Route path="/onboard/vendor" element={<PrivateRoute roles={['admin']}><VendorOnboard/></PrivateRoute>} />
          <Route path="/onboard/auditor" element={<PrivateRoute roles={['admin']}><AuditorOnboard/></PrivateRoute>} />
          <Route path="/assign" element={<PrivateRoute roles={['admin']}><AssignVendor/></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);

function DashboardRouter() {
  const { user } = React.useContext(AuthContext);
  if (user.role === 'admin') return <AdminDashboard />;
  if (user.role === 'auditor') return <AuditorDashboard />;
  return <VendorDashboard />;
}

