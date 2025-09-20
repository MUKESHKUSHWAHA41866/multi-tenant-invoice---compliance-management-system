// import React, { useEffect, useState, useContext } from 'react';
// import api from '../api/api';
// import { AuthContext } from '../contexts/AuthContext';
// import { Link } from 'react-router-dom';

// export default function AdminDashboard(){
//   const [vendors, setVendors] = useState([]);
//   const [auditors, setAuditors] = useState([]);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     // For demo we'll call admin endpoints (you need to implement these if you expand)
//     // In our backend: admin create endpoints exist; list endpoints would be similar; for brevity assume basic lists endpoints
//     async function load(){
//       try {
//         const v = await api.get('/admin/vendors'); // optional: implement if desired
//         setVendors(v.data.vendors || []);
//       } catch(e) { /* ignore if endpoint not implemented */ }
//     }
//     load();
//   }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl mb-4">Admin Dashboard</h1>
//       <div className="flex gap-4">
//         <Link to="/onboard/vendor" className="bg-green-500 p-2 rounded text-white">Onboard Vendor</Link>
//         <Link to="/onboard/auditor" className="bg-indigo-500 p-2 rounded text-white">Onboard Auditor</Link>
//         <Link to="/assign" className="bg-yellow-500 p-2 rounded text-white">Assign Vendor to Auditor</Link>
//       </div>
//       <div className="mt-6">
//         <h2 className="text-xl">Vendors (sample)</h2>
//         <ul>
//           {vendors.length ? vendors.map(v=> <li key={v.id}>{v.name}</li>) : <li>No vendors loaded (optionally implement GET /admin/vendors)</li>}
//         </ul>
//       </div>
//     </div>
//   );
// }





// // frontend/src/pages/AdminDashboard.jsx
// import React, { useEffect, useState } from 'react';
// import api from '../api/api';
// import { Link } from 'react-router-dom';
// import Navbar from '../components/Navbar';

// function Table({ columns = [], rows = [] }) {
//   return (
//     <div className="overflow-auto bg-white shadow rounded">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             {columns.map(c => <th key={c.key} className="px-4 py-2 text-left text-sm font-medium text-gray-600">{c.title}</th>)}
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-gray-100">
//           {rows.map((r, i) => (
//             <tr key={i} className="hover:bg-gray-50">
//               {columns.map(c => <td key={c.key} className="px-4 py-3 text-sm text-gray-700">{c.render ? c.render(r) : r[c.key]}</td>)}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default function AdminDashboard(){
//   const [vendors, setVendors] = useState([]);
//   const [auditors, setAuditors] = useState([]);
//   const [assignments, setAssignments] = useState([]);

//   async function loadAll() {
//     try {
//       const [vRes, aRes, asRes] = await Promise.allSettled([
//         api.get('/admin/vendors'),
//         api.get('/admin/auditors'),
//         api.get('/admin/assignments')
//       ]);
//       if (vRes.status === 'fulfilled') setVendors(vRes.value.data.vendors || []);
//       if (aRes.status === 'fulfilled') setAuditors(aRes.value.data.auditors || []);
//       if (asRes.status === 'fulfilled') setAssignments(asRes.value.data.assignments || []);
//     } catch (e) { console.error(e); }
//   }

//   useEffect(() => { loadAll(); }, []);

//   async function removeAssignment(id) {
//     if (!confirm('Remove this assignment?')) return;
//     try {
//       await api.delete(`/admin/assignments/${id}`);
//       alert('Removed');
//       loadAll();
//     } catch (e) { alert('Delete failed'); }
//   }

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-6xl mx-auto p-6 space-y-6">
//         <div className="flex items-center justify-between">
//           <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
//           <div className="flex gap-3">
//             <Link to="/onboard/vendor" className="bg-green-500 px-3 py-2 rounded text-white">Onboard Vendor</Link>
//             <Link to="/onboard/auditor" className="bg-indigo-500 px-3 py-2 rounded text-white">Onboard Auditor</Link>
//             <Link to="/assign" className="bg-yellow-500 px-3 py-2 rounded text-white">Assign Vendor</Link>
//           </div>
//         </div>

//         <section className="grid md:grid-cols-2 gap-6">
//           <div>
//             <h2 className="text-lg font-medium mb-2">Vendors</h2>
//             <Table
//               columns={[
//                 { key: 'name', title: 'Name' },
//                 { key: 'contactEmail', title: 'Contact Email' },
//                 { key: 'userId', title: 'User Id' }
//               ]}
//               rows={vendors}
//             />
//           </div>

//           <div>
//             <h2 className="text-lg font-medium mb-2">Auditors</h2>
//             <Table
//               columns={[
//                 { key: 'fullName', title: 'Name', render: r => r.fullName },
//                 { key: 'email', title: 'Email', render: r => r.email }
//               ]}
//               rows={auditors}
//             />
//           </div>
//         </section>

//         <section>
//           <h2 className="text-lg font-medium mb-2">Assignments</h2>
//           <Table
//             columns={[
//               { key: 'id', title: 'ID' },
//               { key: 'auditorId', title: 'Auditor', render: r => r.auditorId },
//               { key: 'vendorId', title: 'Vendor', render: r => r.vendorId },
//               { key: 'actions', title: 'Actions', render: r => <button onClick={()=>removeAssignment(r.id)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button> }
//             ]}
//             rows={assignments}
//           />
//         </section>
//       </div>
//     </>
//   );
// }





// // frontend/src/pages/AdminDashboard.jsx
// import React, { useEffect, useState } from 'react';
// import api from '../api/api';
// import { Link } from 'react-router-dom';
// import Navbar from '../components/Navbar';

// function Table({ columns = [], rows = [] }) {
//   return (
//     <div className="overflow-auto bg-white shadow rounded">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             {columns.map(c => (
//               <th
//                 key={c.key}
//                 className="px-4 py-2 text-left text-sm font-semibold text-gray-700"
//               >
//                 {c.title}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-gray-100">
//           {rows.length ? (
//             rows.map((r, i) => (
//               <tr key={i} className="hover:bg-gray-50">
//                 {columns.map(c => (
//                   <td
//                     key={c.key}
//                     className="px-4 py-3 text-sm text-gray-800"
//                   >
//                     {c.render ? c.render(r) : r[c.key]}
//                   </td>
//                 ))}
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td
//                 colSpan={columns.length}
//                 className="px-4 py-3 text-sm text-gray-500 text-center"
//               >
//                 No data
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default function AdminDashboard() {
//   const [vendors, setVendors] = useState([]);
//   const [auditors, setAuditors] = useState([]);
//   const [assignments, setAssignments] = useState([]);

//   async function loadAll() {
//     try {
//       const [vRes, aRes, asRes] = await Promise.allSettled([
//         api.get('/admin/vendors'),
//         api.get('/admin/auditors'),
//         api.get('/admin/assignments'),
//       ]);
//       if (vRes.status === 'fulfilled') setVendors(vRes.value.data.vendors || []);
//       if (aRes.status === 'fulfilled') setAuditors(aRes.value.data.auditors || []);
//       if (asRes.status === 'fulfilled') setAssignments(asRes.value.data.assignments || []);
//     } catch (e) {
//       console.error(e);
//     }
//   }

//   useEffect(() => {
//     loadAll();
//   }, []);

//   async function removeAssignment(id) {
//     if (!confirm('Remove this assignment?')) return;
//     try {
//       await api.delete(`/admin/assignments/${id}`);
//       alert('Removed');
//       loadAll();
//     } catch (e) {
//       alert('Delete failed');
//     }
//   }

//   // lookup helpers
//   function getAuditorName(id) {
//     const a = auditors.find(x => x.id === id);
//     return a ? a.fullName : `#${id}`;
//   }
//   function getVendorName(id) {
//     const v = vendors.find(x => x.id === id);
//     return v ? v.name : `#${id}`;
//   }

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-6xl mx-auto p-6 space-y-8">
//         <div className="flex items-center justify-between">
//           <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
//           <div className="flex gap-3">
//             <Link to="/onboard/vendor" className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white shadow">
//               Onboard Vendor
//             </Link>
//             <Link to="/onboard/auditor" className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded text-white shadow">
//               Onboard Auditor
//             </Link>
//             <Link to="/assign" className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded text-white shadow">
//               Assign Vendor
//             </Link>
//           </div>
//         </div>

//         <section className="grid md:grid-cols-2 gap-8">
//           <div>
//             <h2 className="text-lg font-semibold mb-2">Vendors</h2>
//             <Table
//               columns={[
//                 { key: 'name', title: 'Name' },
//                 { key: 'contactEmail', title: 'Contact Email' },
//                 { key: 'userId', title: 'User ID' },
//               ]}
//               rows={vendors}
//             />
//           </div>

//           <div>
//             <h2 className="text-lg font-semibold mb-2">Auditors</h2>
//             <Table
//               columns={[
//                 { key: 'fullName', title: 'Name', render: r => r.fullName },
//                 { key: 'email', title: 'Email', render: r => r.email },
//               ]}
//               rows={auditors}
//             />
//           </div>
//         </section>

//         <section>
//           <h2 className="text-lg font-semibold mb-2">Assignments</h2>
//           <Table
//             columns={[
//               { key: 'id', title: 'ID' },
//               { key: 'auditorId', title: 'Auditor', render: r => getAuditorName(r.auditorId) },
//               { key: 'vendorId', title: 'Vendor', render: r => getVendorName(r.vendorId) },
//               {
//                 key: 'actions',
//                 title: 'Actions',
//                 render: r => (
//                   <button
//                     onClick={() => removeAssignment(r.id)}
//                     className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow"
//                   >
//                     Remove
//                   </button>
//                 ),
//               },
//             ]}
//             rows={assignments}
//           />
//         </section>
//       </div>
//     </>
//   );
// }








// frontend/src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Table({ columns = [], rows = [] }) {
  return (
    <div className="overflow-auto bg-white shadow rounded">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(c => (
              <th key={c.key} className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.length ? rows.map((r, i) => (
            <tr key={i} className="hover:bg-gray-50">
              {columns.map(c => (
                <td key={c.key} className="px-4 py-3 text-sm text-gray-800">
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          )) : (
            <tr>
              <td colSpan={columns.length} className="px-4 py-6 text-sm text-gray-500 text-center">
                No data
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Badge({ children, color = 'gray' }) {
  const base = 'inline-block text-xs font-semibold px-2 py-1 rounded';
  const map = {
    gray: 'bg-gray-100 text-gray-700',
    green: 'bg-green-100 text-green-800',
    blue: 'bg-blue-100 text-blue-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800'
  };
  return <span className={`${base} ${map[color] || map.gray}`}>{children}</span>;
}

export default function AdminDashboard() {
  const [vendors, setVendors] = useState([]);
  const [auditors, setAuditors] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [selectedVendorId, setSelectedVendorId] = useState(null);
  const [vendorDocs, setVendorDocs] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  async function loadAll() {
    try {
      const [vRes, aRes, asRes] = await Promise.allSettled([
        api.get('/admin/vendors'),
        api.get('/admin/auditors'),
        api.get('/admin/assignments'),
      ]);
      if (vRes.status === 'fulfilled') setVendors(vRes.value.data.vendors || []);
      if (aRes.status === 'fulfilled') setAuditors(aRes.value.data.auditors || []);
      if (asRes.status === 'fulfilled') setAssignments(asRes.value.data.assignments || []);
    } catch (e) {
      console.error('loadAll error', e);
    }
  }

  useEffect(() => {
    loadAll();
  }, [refreshKey]);

  // load documents for vendor
  async function loadVendorDocs(vendorId) {
    if (!vendorId) return setVendorDocs([]);
    setLoadingDocs(true);
    try {
      const res = await api.get(`/documents/vendor/${vendorId}`);
      setVendorDocs(res.data.docs || []);
      setSelectedVendorId(vendorId);
    } catch (e) {
      console.error('loadVendorDocs', e);
      alert('Failed to load vendor documents');
    } finally {
      setLoadingDocs(false);
    }
  }

  // remove assignment
  async function removeAssignment(id) {
    if (!confirm('Remove this assignment?')) return;
    try {
      await api.delete(`/admin/assignments/${id}`);
      alert('Assignment removed');
      setRefreshKey(k => k + 1);
    } catch (e) {
      console.error('removeAssignment', e);
      alert('Failed to remove assignment');
    }
  }

  // Download helpers (use meta.url if present for cloud storage)
  function downloadFromUrl(url, filename) {
    try {
      const a = document.createElement('a');
      a.href = url;
      a.setAttribute('download', filename || '');
      a.setAttribute('target', '_blank');
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error('downloadFromUrl', err);
      alert('Unable to download file');
    }
  }

  async function downloadDoc(doc) {
    try {
      const url = doc?.meta?.url;
      if (url) { downloadFromUrl(url, doc.originalname); return; }
      const res = await api.get(`/documents/${doc.id}/download`, { responseType: 'blob' });
      const blobUrl = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', doc.originalname || `document-${doc.id}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (e) {
      console.error('downloadDoc', e);
      alert('Download failed');
    }
  }

  async function printDoc(docId) {
    try {
      const res = await api.get(`/documents/${docId}/print`, { responseType: 'text' });
      const w = window.open('', '_blank');
      w.document.open();
      w.document.write(res.data);
      w.document.close();
      w.focus();
    } catch (e) {
      console.error('printDoc', e);
      alert('Print failed');
    }
  }

  async function updateStatus(docId, status) {
    try {
      // include vendorId for tenantGuard validation
      const vendorIdToSend = selectedVendorId || null;
      await api.patch(`/documents/${docId}/status`, { status, vendorId: vendorIdToSend });
      // reload docs
      loadVendorDocs(selectedVendorId);
    } catch (e) {
      console.error('updateStatus', e);
      alert('Failed to update status');
    }
  }

  async function sendReminder(vendorId) {
    if (!vendorId) return alert('Missing vendor id');
    const msg = prompt('Reminder message to vendor:');
    if (!msg) return;
    try {
      await api.post('/documents/reminder', { vendorId, message: msg });
      alert('Reminder sent (or logged)');
    } catch (e) {
      console.error('sendReminder', e);
      alert('Failed to send reminder');
    }
  }

  // lookup helpers
  function getAuditorName(id) {
    const a = auditors.find(x => x.id === id);
    return a ? a.fullName : `#${id}`;
  }
  function getVendorName(id) {
    const v = vendors.find(x => x.id === id);
    return v ? v.name : `#${id}`;
  }

  // render document row actions
  function DocActions({ doc }) {
    return (
      <div className="flex items-center gap-2">
        <button onClick={() => downloadDoc(doc)} className="text-sky-600 hover:underline">Download</button>
        <button onClick={() => printDoc(doc.id)} className="text-sky-600 hover:underline">Print</button>
        <button onClick={() => updateStatus(doc.id, 'reviewed')} className="px-2 py-1 bg-blue-500 text-white rounded text-sm">Mark Reviewed</button>
        <button onClick={() => updateStatus(doc.id, 'approved')} className="px-2 py-1 bg-green-500 text-white rounded text-sm">Approve</button>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">Overview of vendors, auditors, assignments and documents — admin can perform any auditor/vendor actions.</p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/onboard/vendor" className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white shadow">Onboard Vendor</Link>
            <Link to="/onboard/auditor" className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded text-white shadow">Onboard Auditor</Link>
            <Link to="/assign" className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded text-white shadow">Assign Vendor</Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="col-span-1 space-y-4">
            <div className="p-4 bg-white rounded shadow">
              <h3 className="text-lg font-semibold mb-3">Vendors</h3>
              <div className="space-y-2 max-h-64 overflow-auto">
                {vendors.map(v => (
                  <div key={v.id} className="flex items-center justify-between p-2 rounded hover:bg-gray-50">
                    <div>
                      <div className="font-medium">{v.name}</div>
                      <div className="text-xs text-gray-500">{v.contactEmail}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => loadVendorDocs(v.id)}
                        className="text-sm px-2 py-1 bg-sky-100 text-sky-700 rounded"
                      >
                        View Docs
                      </button>
                      <button
                        onClick={() => sendReminder(v.id)}
                        className="text-sm px-2 py-1 bg-yellow-100 text-yellow-800 rounded"
                      >
                        Send Reminder
                      </button>
                    </div>
                  </div>
                ))}
                {!vendors.length && <div className="text-sm text-gray-500">No vendors</div>}
              </div>
            </div>

            <div className="p-4 bg-white rounded shadow">
              <h3 className="text-lg font-semibold mb-3">Auditors</h3>
              <div className="space-y-2 max-h-48 overflow-auto">
                {auditors.map(a => (
                  <div key={a.id} className="flex items-center justify-between p-2 rounded hover:bg-gray-50">
                    <div>
                      <div className="font-medium">{a.fullName}</div>
                      <div className="text-xs text-gray-500">{a.email}</div>
                    </div>
                  </div>
                ))}
                {!auditors.length && <div className="text-sm text-gray-500">No auditors</div>}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="p-4 bg-white rounded shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">Assignments</h3>
                <div className="text-sm text-gray-500">Total: {assignments.length}</div>
              </div>

              <Table
                columns={[
                  { key: 'id', title: 'ID' },
                  { key: 'auditor', title: 'Auditor', render: r => getAuditorName(r.auditorId) },
                  { key: 'vendor', title: 'Vendor', render: r => getVendorName(r.vendorId) },
                  { key: 'actions', title: 'Actions', render: r => (
                    <div className="flex items-center gap-2">
                      <button onClick={() => loadVendorDocs(r.vendorId)} className="px-2 py-1 text-sm bg-sky-100 text-sky-700 rounded">View Docs</button>
                      <button onClick={() => removeAssignment(r.id)} className="px-2 py-1 text-sm bg-red-500 text-white rounded">Remove</button>
                    </div>
                  ) }
                ]}
                rows={assignments}
              />
            </div>

            <div className="p-4 bg-white rounded shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{selectedVendorId ? `Documents — ${getVendorName(selectedVendorId)}` : 'Documents (select vendor)'}</h3>
                <div className="text-sm text-gray-500">{loadingDocs ? 'Loading...' : `${vendorDocs.length} documents`}</div>
              </div>

              {selectedVendorId ? (
                vendorDocs.length ? (
                  <div className="divide-y">
                    {vendorDocs.map(doc => (
                      <div key={doc.id} className="py-3 flex items-center justify-between">
                        <div>
                          <div className="font-medium">{doc.originalname}</div>
                          <div className="text-xs text-gray-500">{doc.category} · uploaded: {new Date(doc.createdAt).toLocaleString()}</div>
                        </div>

                        <div className="flex items-center gap-3">
                          <DocActions doc={doc} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 p-4">No documents for this vendor.</div>
                )
              ) : (
                <div className="text-sm text-gray-500 p-4">Pick a vendor on the left to view documents and take actions.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
