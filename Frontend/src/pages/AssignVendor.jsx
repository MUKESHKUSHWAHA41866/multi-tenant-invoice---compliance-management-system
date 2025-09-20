// // frontend/src/pages/AssignVendor.jsx
// import React, { useEffect, useState } from 'react';
// import api from '../api/api';
// import { useNavigate } from 'react-router-dom';

// export default function AssignVendor(){
//   const [vendors, setVendors] = useState([]);
//   const [auditors, setAuditors] = useState([]);
//   const [vendorId, setVendorId] = useState('');
//   const [auditorId, setAuditorId] = useState('');
//   const nav = useNavigate();

//   useEffect(() => {
//     async function load() {
//       try {
//         const v = await api.get('/admin/vendors');
//         setVendors(v.data.vendors || []);
//         const a = await api.get('/admin/auditors');
//         setAuditors(a.data.auditors || []);
//       } catch(e) { console.error(e); }
//     }
//     load();
//   }, []);

//   async function submit(e) {
//     e.preventDefault();
//     try {
//       await api.post('/admin/assign', { vendorId, auditorId });
//       alert('Assigned');
//       nav('/');
//     } catch(e) {
//       alert(e?.response?.data?.message || 'Error');
//     }
//   }

//   return (
//     <form onSubmit={submit} className="p-6 max-w-lg">
//       <h2 className="text-xl mb-4">Assign Vendor to Auditor</h2>
//       <label>Vendor</label>
//       <select value={vendorId} onChange={e=>setVendorId(e.target.value)} className="w-full p-2 border mb-2">
//         <option value="">Select vendor</option>
//         {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
//       </select>

//       <label>Auditor</label>
//       <select value={auditorId} onChange={e=>setAuditorId(e.target.value)} className="w-full p-2 border mb-2">
//         <option value="">Select auditor</option>
//         {auditors.map(a => <option key={a.id} value={a.id}>{a.fullName}</option>)}
//       </select>

//       <button className="bg-blue-600 text-white p-2 rounded">Assign</button>
//     </form>
//   );
// }

















// frontend/src/pages/AssignVendor.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function AssignVendor(){
  const [vendors, setVendors] = useState([]);
  const [auditors, setAuditors] = useState([]);
  const [vendorId, setVendorId] = useState('');
  const [auditorId, setAuditorId] = useState('');
  const nav = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const v = await api.get('/admin/vendors');
        setVendors(v.data.vendors || []);
        const a = await api.get('/admin/auditors');
        setAuditors(a.data.auditors || []);
      } catch(e) { console.error(e); }
    }
    load();
  }, []);

  async function submit(e) {
    e.preventDefault();
    try {
      await api.post('/admin/assign', { vendorId, auditorId });
      alert('Assigned');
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
          <h2 className="text-xl mb-4">Assign Vendor to Auditor</h2>

          <label className="block text-sm mb-1">Vendor</label>
          <select value={vendorId} onChange={e=>setVendorId(e.target.value)} className="w-full p-2 border mb-4 rounded">
            <option value="">Select vendor</option>
            {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>

          <label className="block text-sm mb-1">Auditor</label>
          <select value={auditorId} onChange={e=>setAuditorId(e.target.value)} className="w-full p-2 border mb-4 rounded">
            <option value="">Select auditor</option>
            {auditors.map(a => <option key={a.id} value={a.id}>{a.fullName}</option>)}
          </select>

          <div className="flex justify-end">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Assign</button>
          </div>
        </form>
      </div>
    </>
  );
}

