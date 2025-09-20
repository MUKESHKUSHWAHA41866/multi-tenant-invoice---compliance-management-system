// import React, { useState, useContext } from 'react';
// import api from '../api/api';
// import { AuthContext } from '../contexts/AuthContext';
// import { useNavigate } from 'react-router-dom';

// export default function Login(){
//   const [email,setEmail] = useState('');
//   const [password,setPassword] = useState('');
//   const { loginSuccess } = useContext(AuthContext);
//   const navigate = useNavigate();

//   async function submit(e){
//     e.preventDefault();
//     try {
//       const res = await api.post('/auth/login', { email, password });
//       loginSuccess(res.data);
//       navigate('/');
//     } catch(err) {
//       alert(err?.response?.data?.message || 'Login failed');
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <form onSubmit={submit} className="bg-white p-8 rounded shadow-md w-full max-w-sm">
//         <h2 className="text-xl mb-4">Sign in</h2>
//         <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full mb-2 p-2 border"/>
//         <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full mb-4 p-2 border"/>
//         <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
//       </form>
//     </div>
//   );
// }







// frontend/src/pages/Login.jsx
import React, { useState, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const { loginSuccess } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function submit(e){
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      loginSuccess(res.data);
      navigate('/');
    } catch(err) {
      alert(err?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <form onSubmit={submit} className="bg-white p-8 rounded shadow-md w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
          <label className="text-sm">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full mb-3 p-2 border rounded" />
          <label className="text-sm">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full mb-4 p-2 border rounded" />
          <button disabled={loading} className="w-full bg-indigo-600 text-white p-2 rounded">{loading ? 'Signing in...' : 'Login'}</button>
        </form>
      </div>
    </>
  );
}
