// import React, { useState } from 'react';
// import api from '../api/api';
// import { useNavigate } from 'react-router-dom';

// export default function AuditorOnboard() {
//   const [fullName,setFullName] = useState('');
//   const [email,setEmail] = useState('');
//   const [password,setPassword] = useState('');
//   const nav = useNavigate();

//   async function submit(e){
//     e.preventDefault();
//     try {
//       await api.post('/admin/auditors', { fullName, email, password });
//       alert('Auditor created');
//       nav('/');
//     } catch(e) {
//       alert(e?.response?.data?.message || 'Error');
//     }
//   }

//   return (
//     <form onSubmit={submit} className="p-6 max-w-lg">
//       <h2 className="text-xl mb-4">Onboard Auditor</h2>
//       <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Full name" className="w-full mb-2 p-2 border"/>
//       <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full mb-2 p-2 border"/>
//       <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full mb-2 p-2 border"/>
//       <button className="bg-blue-600 text-white p-2 rounded mt-2">Create Auditor</button>
//     </form>
//   );
// }












// frontend/src/pages/AuditorOnboard.jsx
import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function AuditorOnboard(){
  const [fullName,setFullName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try {
      await api.post('/admin/auditors', { fullName, email, password });
      alert('Auditor created');
      nav('/');
    } catch(e) {
      alert(e?.response?.data?.message || 'Error');
    }
  }

  return (
    <>
      <Navbar />
      <div className="max-w-md mx-auto p-6">
        <form onSubmit={submit} className="bg-white p-6 rounded shadow">
          <h2 className="text-xl mb-4">Onboard Auditor</h2>
          <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Full name" className="w-full mb-2 p-2 border rounded"/>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full mb-2 p-2 border rounded"/>
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full mb-2 p-2 border rounded"/>
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white p-2 rounded">Create Auditor</button>
          </div>
        </form>
      </div>
    </>
  );
}
