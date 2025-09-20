// import React, { createContext, useState, useEffect } from 'react';
// import api, { setAuthToken } from '../api/api';

// export const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(() => {
//     const raw = localStorage.getItem('user');
//     return raw ? JSON.parse(raw) : null;
//   });
//   const [token, setToken] = useState(() => localStorage.getItem('token') || null);

//   useEffect(() => {
//     setAuthToken(token);
//     if (token && !user) {
//       // optionally fetch profile
//     }
//   }, [token]);

//   function loginSuccess(data) {
//     setToken(data.token);
//     setUser(data.user);
//     localStorage.setItem('token', data.token);
//     localStorage.setItem('user', JSON.stringify(data.user));
//     setAuthToken(data.token);
//   }

//   function logout() {
//     setToken(null);
//     setUser(null);
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setAuthToken(null);
//   }

//   return (
//     <AuthContext.Provider value={{ user, token, loginSuccess, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }





// frontend/src/contexts/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import api, { setAuthToken, logoutApi } from '../api/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setAuthToken(token);
    // If token exists but no user, fetch /auth/me
    async function fetchMe() {
      if (!token) return;
      if (user) return;
      setLoading(true);
      try {
        const res = await api.get('/auth/me');
        if (res.data && res.data.user) {
          setUser(res.data.user);
          localStorage.setItem('user', JSON.stringify(res.data.user));
        }
      } catch (e) {
        // token invalid or expired
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setAuthToken(null);
      } finally {
        setLoading(false);
      }
    }
    fetchMe();
  }, [token]);

  function loginSuccess(data) {
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setAuthToken(data.token);
  }

  async function logout() {
    try {
      await logoutApi();
    } catch (e) {
      // ignore
    }
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, loginSuccess, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
