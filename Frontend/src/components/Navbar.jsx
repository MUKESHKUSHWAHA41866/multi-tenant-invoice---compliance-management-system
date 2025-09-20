// frontend/src/components/Navbar.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">InvoiceManager</Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div className="text-sm text-sky-100">
                <div className="font-medium">{user.fullName}</div>
                <div className="text-xs opacity-90">{user.email} · <span className="capitalize">{user.role}</span></div>
              </div>
              <button
                onClick={logout}
                className="bg-white text-indigo-700 px-3 py-1 rounded-md text-sm font-medium hover:opacity-90"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-white text-indigo-700 px-3 py-1 rounded-md text-sm font-medium hover:opacity-90">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  );
}
