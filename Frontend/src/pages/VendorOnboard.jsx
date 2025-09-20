// import React, { useState } from 'react';
// import api from '../api/api';
// import { useNavigate } from 'react-router-dom';

// export default function VendorOnboard(){
//   const [name,setName]=useState('');
//   const [contactEmail,setContactEmail]=useState('');
//   const [fullName,setFullName]=useState('');
//   const [email,setEmail]=useState('');
//   const [password,setPassword]=useState('');
//   const nav = useNavigate();

//   async function submit(e){
//     e.preventDefault();
//     try {
//       await api.post('/admin/vendors', { name, contactEmail, fullName, email, password });
//       alert('Vendor created');
//       nav('/');
//     } catch(e) {
//       alert(e?.response?.data?.message || 'Error');
//     }
//   }

//   return (
//     <form onSubmit={submit} className="p-6 max-w-lg">
//       <h2 className="text-xl mb-4">Onboard Vendor</h2>
//       <input value={name} onChange={e=>setName(e.target.value)} placeholder="Vendor Name" className="w-full mb-2 p-2 border"/>
//       <input value={contactEmail} onChange={e=>setContactEmail(e.target.value)} placeholder="Contact Email" className="w-full mb-2 p-2 border"/>
//       <h3 className="mt-4">Create login for vendor (optional)</h3>
//       <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Vendor user full name" className="w-full mb-2 p-2 border"/>
//       <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Vendor user email" className="w-full mb-2 p-2 border"/>
//       <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Vendor user password" className="w-full mb-2 p-2 border"/>
//       <button className="bg-blue-600 text-white p-2 rounded mt-2">Create Vendor</button>
//     </form>
//   );
// }









// frontend/src/pages/VendorOnboard.jsx
import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function VendorOnboard(){
  const [name,setName]=useState('');
  const [contactEmail,setContactEmail]=useState('');
  const [fullName,setFullName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try {
      await api.post('/admin/vendors', { name, contactEmail, fullName, email, password });
      alert('Vendor created');
      nav('/');
    } catch(e) {
      alert(e?.response?.data?.message || 'Error');
    }
  }

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto p-6">
        <form onSubmit={submit} className="bg-white p-6 rounded shadow">
          <h2 className="text-xl mb-4">Onboard Vendor</h2>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Vendor Name" className="w-full mb-2 p-2 border rounded"/>
          <input value={contactEmail} onChange={e=>setContactEmail(e.target.value)} placeholder="Contact Email" className="w-full mb-2 p-2 border rounded"/>

          <h3 className="mt-4 font-medium">Create login for vendor (optional)</h3>
          <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Vendor user full name" className="w-full mb-2 p-2 border rounded"/>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Vendor user email" className="w-full mb-2 p-2 border rounded"/>
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Vendor user password" className="w-full mb-2 p-2 border rounded"/>
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white p-2 rounded">Create Vendor</button>
          </div>
        </form>
      </div>
    </>
  );
}
