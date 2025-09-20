// import React, { useEffect, useState, useContext } from 'react';
// import api from '../api/api';
// import { AuthContext } from '../contexts/AuthContext';

// export default function AuditorDashboard() {
//   const [vendors, setVendors] = useState([]);
//   const [selectedVendor, setSelectedVendor] = useState(null);
//   const [docs, setDocs] = useState([]);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     async function load() {
//       try {
//         const res = await api.get('/auditors/assigned');
//         setVendors(res.data.vendors || []);
//       } catch (e) { console.error(e); }
//     }
//     load();
//   }, []);

//   async function loadVendorDocs(vendorId) {
//     try {
//       const res = await api.get(`/documents/vendor/${vendorId}`);
//       setDocs(res.data.docs || []);
//       setSelectedVendor(vendors.find(v => v.id === Number(vendorId)));
//     } catch (e) { console.error(e); }
//   }

//   async function sendReminder() {
//     const msg = prompt('Reminder message to vendor:');
//     if (!msg || !selectedVendor) return;
//     await api.post('/documents/reminder', { vendorId: selectedVendor.id, message: msg });
//     alert('Reminder sent (or logged)');
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl">Auditor Dashboard</h1>
//       <div className="mt-4">
//         <h2>Assigned Vendors</h2>
//         <ul>
//           {vendors.map(v => (
//             <li key={v.id} className="my-2">
//               <button onClick={() => loadVendorDocs(v.id)} className="p-2 border rounded">
//                 {v.name}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {selectedVendor && (
//         <div className="mt-6">
//           <h2>Documents for {selectedVendor.name}</h2>
//           <button onClick={sendReminder} className="bg-yellow-500 p-2 rounded mb-2">
//             Send Reminder
//           </button>
//           <ul>
//             {docs.map(d => (
//               <li key={d.id} className="border p-2 my-1">
//                 {d.originalname} - {d.category} - 
//                 <a href={`${import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'}/documents/${d.id}/download`} target="_blank" rel="noreferrer">Download</a>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }












// // frontend/src/pages/AuditorDashboard.jsx
// import React, { useEffect, useState, useContext } from 'react';
// import api from '../api/api';
// import { AuthContext } from '../contexts/AuthContext';
// import Navbar from '../components/Navbar';

// export default function AuditorDashboard(){
//   const [vendors, setVendors] = useState([]);
//   const [selectedVendor, setSelectedVendor] = useState(null);
//   const [docs, setDocs] = useState([]);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     async function load() {
//       try {
//         const res = await api.get('/auditors/assigned');
//         setVendors(res.data.vendors || []);
//       } catch (e) { console.error(e); }
//     }
//     load();
//   }, []);

// //   async function downloadDoc(docId, filename) {
// //   try {
// //     const res = await api.get(`/documents/${docId}/download`, { responseType: 'blob' });
// //     const url = window.URL.createObjectURL(new Blob([res.data]));
// //     const link = document.createElement('a');
// //     link.href = url;
// //     link.setAttribute('download', filename);
// //     document.body.appendChild(link);
// //     link.click();
// //     link.remove();
// //   } catch (e) {
// //     alert('Download failed');
// //     console.error(e);
// //   }
// // }

// // async function printDoc(docId) {
// //   try {
// //     const res = await api.get(`/documents/${docId}/print`, { responseType: 'text' });
// //     const printWindow = window.open('', '_blank');
// //     printWindow.document.write(res.data);
// //     printWindow.document.close();
// //     printWindow.focus();
// //   } catch (e) {
// //     alert('Print failed');
// //     console.error(e);
// //   }
// // }

// // frontend utility (put inside the component or in a small helper file)
// async function printDoc(docId) {
//   try {
//     // request the HTML print page (server returns HTML with embedded file)
//     const res = await api.get(`/documents/${docId}/print`, { responseType: 'text' });
//     // open a new window and write the HTML
//     const w = window.open('', '_blank');
//     w.document.open();
//     w.document.write(res.data);
//     w.document.close();
//     w.focus();
//     // window.print will be triggered automatically by the HTML's onload script
//   } catch (err) {
//     console.error(err);
//     alert(err?.response?.data?.message || 'Unable to open print view');
//   }
// }


// async function downloadDoc(docId, filename) {
//   try {
//     const res = await api.get(`/documents/${docId}/download`, { responseType: 'blob' });
//     const url = window.URL.createObjectURL(new Blob([res.data]));
//     const link = document.createElement('a');
//     link.href = url;
//     link.setAttribute('download', filename || `document-${docId}`);
//     document.body.appendChild(link);
//     link.click();
//     link.remove();
//     window.URL.revokeObjectURL(url);
//   } catch (e) {
//     console.error(e);
//     alert('Download failed');
//   }
// }

//   async function loadVendorDocs(vendorId) {
//     try {
//       const res = await api.get(`/documents/vendor/${vendorId}`);
//       setDocs(res.data.docs || []);
//       setSelectedVendor(vendors.find(v => v.id === Number(vendorId)));
//     } catch (e) { console.error(e); }
//   }

//   async function sendReminder() {
//     const msg = prompt('Reminder message to vendor:');
//     if (!msg || !selectedVendor) return;
//     try {
//       await api.post('/documents/reminder', { vendorId: selectedVendor.id, message: msg });
//       alert('Reminder sent (or logged)');
//     } catch (e) { alert('Failed to send'); }
//   }

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-6xl mx-auto p-6">
//         <h1 className="text-2xl font-semibold mb-4">Auditor Dashboard</h1>

//         <div className="grid md:grid-cols-3 gap-6">
//           <div className="bg-white p-4 rounded shadow">
//             <h3 className="font-medium mb-2">Assigned Vendors</h3>
//             <ul className="space-y-2">
//               {vendors.map(v => (
//                 <li key={v.id}>
//                   <button onClick={() => loadVendorDocs(v.id)} className="w-full text-left p-2 rounded hover:bg-gray-50">{v.name}</button>
//                 </li>
//               ))}
//               {!vendors.length && <li className="text-sm text-gray-500">No vendors assigned</li>}
//             </ul>
//           </div>

//           <div className="md:col-span-2 bg-white p-4 rounded shadow">
//             {selectedVendor ? (
//               <>
//                 <div className="flex items-center justify-between">
//                   <h3 className="font-medium">Documents for {selectedVendor.name}</h3>
//                   <div className="flex gap-2">
//                     <button onClick={sendReminder} className="bg-yellow-400 px-3 py-1 rounded">Send Reminder</button>
//                   </div>
//                 </div>

//                 <div className="mt-3 divide-y">
//                   {docs.map(d => (
//                     <div key={d.id} className="py-2 flex items-center justify-between">
//                       <div>
//                         <div className="font-medium">{d.originalname}</div>
//                         <div className="text-sm text-gray-500">{d.category} · {d.status}</div>
//                       </div>
//                       <div className="flex gap-3">
//                         {/* <a className="text-sky-600" href={`${import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'}/documents/${d.id}/download`} target="_blank" rel="noreferrer">Download</a> */}
//                              <button 
//   onClick={() => downloadDoc(d.id, d.originalname)} 
//   className="text-sky-600"
// >
//   Download
// </button>

// <button onClick={() => printDoc(d.id)} className="text-sky-600">Print</button>

//                         {/* <a className="text-sky-600" href={`${import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'}/documents/${d.id}/print`} target="_blank" rel="noreferrer">Print</a> */}
//                       </div>
//                     </div>
//                   ))}
//                   {!docs.length && <div className="text-sm text-gray-500 py-3">No documents</div>}
//                 </div>
//               </>
//             ) : (
//               <div className="text-sm text-gray-500">Select a vendor to view documents.</div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }











// frontend/src/pages/AuditorDashboard.jsx
import React, { useEffect, useState, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';

export default function AuditorDashboard(){
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [docs, setDocs] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/auditors/assigned');
        setVendors(res.data.vendors || []);
      } catch (e) { console.error('load assigned vendors', e); }
    }
    load();
  }, []);

  async function loadVendorDocs(vendorId) {
    try {
      const res = await api.get(`/documents/vendor/${vendorId}`);
      setDocs(res.data.docs || []);
      setSelectedVendor(vendors.find(v => v.id === Number(vendorId)) || null);
    } catch (e) { 
      console.error('loadVendorDocs error', e);
      alert('Failed to load vendor documents');
    }
  }

  // Download from public URL (Cloudinary/S3) quickly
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
      console.error('downloadFromUrl error', err);
      alert('Unable to download file from URL');
    }
  }

  // Try meta.url first; otherwise fetch blob from backend download endpoint
  async function downloadDoc(doc) {
    try {
      const url = doc?.meta?.url;
      if (url) {
        downloadFromUrl(url, doc.originalname);
        return;
      }

      // fallback: use protected backend endpoint (Axios will include Authorization)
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
      console.error('downloadDoc error', e);
      alert('Download failed');
    }
  }

  // Print: request backend print HTML (which should reference the cloud URL) and open it
  async function printDoc(docId) {
    try {
      const res = await api.get(`/documents/${docId}/print`, { responseType: 'text' });
      const printWindow = window.open('', '_blank');
      printWindow.document.open();
      printWindow.document.write(res.data);
      printWindow.document.close();
      printWindow.focus();
      // server-side HTML can auto-trigger window.print()
    } catch (e) {
      console.error('printDoc error', e);
      alert('Print failed');
    }
  }

   // NEW: update document status (admin/auditor)
  // async function updateStatus(docId, status) {
  //   try {
  //     await api.patch(`/documents/${docId}/status`, { status });
  //     // refresh list after update
  //     if (selectedVendor) {
  //       loadVendorDocs(selectedVendor.id);
  //     } else {
  //       // if no selectedVendor, reload all vendors' docs or do nothing
  //       setDocs(prev => prev.map(d => (d.id === docId ? { ...d, status } : d)));
  //     }
  //     // optional toast:
  //     // alert(`Status updated to ${status}`);
  //   } catch (err) {
  //     console.error('updateStatus error', err);
  //     alert(err?.response?.data?.message || 'Failed to update status');
  //   }
  // }


  async function updateStatus(docId, status) {
  try {
    // include vendorId so tenantGuard can validate auditor permission
    const vendorIdToSend = selectedVendor ? selectedVendor.id : null;
    await api.patch(`/documents/${docId}/status`, { status, vendorId: vendorIdToSend });

    // refresh list after update
    if (selectedVendor) {
      loadVendorDocs(selectedVendor.id);
    } else {
      setDocs(prev => prev.map(d => (d.id === docId ? { ...d, status } : d)));
    }
  } catch (err) {
    console.error('updateStatus error', err);
    alert(err?.response?.data?.message || 'Failed to update status');
  }
}


  async function sendReminder() {
    const msg = prompt('Reminder message to vendor:');
    if (!msg || !selectedVendor) return;
    try {
      await api.post('/documents/reminder', { vendorId: selectedVendor.id, message: msg });
      alert('Reminder sent (or logged)');
    } catch (e) {
      console.error('sendReminder error', e);
      alert('Failed to send reminder');
    }
  }

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">Auditor Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-medium mb-2">Assigned Vendors</h3>
            <ul className="space-y-2">
              {vendors.map(v => (
                <li key={v.id}>
                  <button 
                    onClick={() => loadVendorDocs(v.id)} 
                    className="w-full text-left p-2 rounded hover:bg-gray-50"
                  >
                    {v.name}
                  </button>
                </li>
              ))}
              {!vendors.length && <li className="text-sm text-gray-500">No vendors assigned</li>}
            </ul>
          </div>

          <div className="md:col-span-2 bg-white p-4 rounded shadow">
            {selectedVendor ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Documents for {selectedVendor.name}</h3>
                  <div className="flex gap-2">
                    <button onClick={sendReminder} className="bg-yellow-400 px-3 py-1 rounded">Send Reminder</button>
                  </div>
                </div>

                <div className="mt-3 divide-y">
                  {docs.map(d => (
                    <div key={d.id} className="py-2 flex items-center justify-between">
                      <div>
                        <div className="font-medium">{d.originalname}</div>
                        <div className="text-sm text-gray-500">{d.category} · {d.status}</div>
                      </div>
                      <div className="flex gap-3">
                        <button onClick={() => downloadDoc(d)} className="text-sky-600">Download</button>
                        <button onClick={() => printDoc(d.id)} className="text-sky-600">Print</button>

                        {/* only show reviewer actions to auditors and admins */}
                        {(user?.role === 'auditor' || user?.role === 'admin') && (
                          <div className="flex gap-2 ml-4">
                            <button
                              onClick={() => updateStatus(d.id, 'reviewed')}
                              className="px-2 py-1 bg-blue-500 text-white rounded text-sm"
                            >
                              Mark Reviewed
                            </button>
                            <button
                              onClick={() => updateStatus(d.id, 'approved')}
                              className="px-2 py-1 bg-green-500 text-white rounded text-sm"
                            >
                              Approve
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {!docs.length && <div className="text-sm text-gray-500 py-3">No documents</div>}
                </div>
              </>
            ) : (
              <div className="text-sm text-gray-500">Select a vendor to view documents.</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

