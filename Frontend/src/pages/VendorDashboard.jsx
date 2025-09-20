// import React, { useContext, useEffect, useState } from 'react';
// import { AuthContext } from '../contexts/AuthContext';
// import api from '../api/api';
// import DocumentUploader from '../components/DocumentUploader';

// export default function VendorDashboard(){
//   const { user } = useContext(AuthContext);
//   const [docs, setDocs] = useState([]);

//   async function loadDocs() {
//     try {
//       const res = await api.get(`/documents/vendor/${user.vendorId}`);
//       setDocs(res.data.docs);
//     } catch (e) { console.error(e); }
//   }

//   useEffect(() => { if (user?.vendorId) loadDocs(); }, [user]);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl">Vendor Dashboard</h1>
//       <DocumentUploader vendorId={user.vendorId} onUploaded={() => loadDocs()} />
//       <h2 className="mt-4">Documents</h2>
//       <ul>
//         {docs.map(d => (
//           <li key={d.id} className="border p-2 my-2">
//             {d.originalname} - {d.category} - <a className="text-blue-600" href={`http://localhost:4000/api/documents/${d.id}/download`}>Download</a>
//             &nbsp;|&nbsp;<a target="_blank" href={`http://localhost:4000/api/documents/${d.id}/print`} rel="noreferrer">Print</a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }













// // frontend/src/pages/VendorDashboard.jsx
// import React, { useContext, useEffect, useState } from 'react';
// import { AuthContext } from '../contexts/AuthContext';
// import api from '../api/api';
// import DocumentUploader from '../components/DocumentUploader';
// import Navbar from '../components/Navbar';

// export default function VendorDashboard(){
//   const { user } = useContext(AuthContext);
//   const [docs, setDocs] = useState([]);

//   async function loadDocs() {
//     try {
//       const res = await api.get(`/documents/vendor/${user.vendorId}`);
//       setDocs(res.data.docs || []);
//     } catch (e) { console.error(e); }
//   }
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

//   useEffect(() => { if (user?.vendorId) loadDocs(); }, [user]);

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-4xl mx-auto p-6 space-y-6">
//         <h1 className="text-2xl font-semibold">Vendor Dashboard</h1>
//         <DocumentUploader vendorId={user.vendorId} onUploaded={() => loadDocs()} />

//         <div className="bg-white p-4 rounded shadow">
//           <h2 className="font-medium mb-3">My Documents</h2>
//           <div className="divide-y">
//             {docs.map(d => (
//               <div key={d.id} className="py-3 flex justify-between items-center">
//                 <div>
//                   <div className="font-medium">{d.originalname}</div>
//                   <div className="text-sm text-gray-500">{d.category} · {d.status}</div>
//                 </div>
//                 <div className="flex gap-3">
//                   {/* <a className="text-sky-600" href={`${import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'}/documents/${d.id}/download`} target="_blank" rel="noreferrer">Download</a> */}
//                   <button 
//   onClick={() => downloadDoc(d.id, d.originalname)} 
//   className="text-sky-600"
// >
//   Download
// </button>
// <button onClick={() => printDoc(d.id)} className="text-sky-600">Print</button>

//                   {/* <a className="text-sky-600" href={`${import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'}/documents/${d.id}/print`} target="_blank" rel="noreferrer">Print</a> */}
//                 </div>
//               </div>
//             ))}
//             {!docs.length && <div className="text-sm text-gray-500 p-3">No documents yet</div>}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }








// frontend/src/pages/VendorDashboard.jsx
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import api from '../api/api';
import DocumentUploader from '../components/DocumentUploader';
import Navbar from '../components/Navbar';

export default function VendorDashboard(){
  const { user } = useContext(AuthContext);
  const [docs, setDocs] = useState([]);

  async function loadDocs() {
    try {
      const res = await api.get(`/documents/vendor/${user.vendorId}`);
      setDocs(res.data.docs || []);
    } catch (e) { console.error(e); }
  }

  // Helper: force download from a public URL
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

  // Attempt to download using doc.meta.url if present, otherwise fallback to API blob fetch
  async function downloadDoc(doc) {
    try {
      // If Cloudinary/S3 URL present, open it directly (fastest)
      const url = doc?.meta?.url;
      if (url) {
        // Some browsers support download attribute; others will open in new tab
        downloadFromUrl(url, doc.originalname);
        return;
      }

      // Fallback: call backend endpoint which may redirect to cloud or stream file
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
      console.error(e);
      alert('Download failed');
    }
  }

  // Print: ask backend for printable HTML (backend should reference doc.meta.url)
  async function printDoc(docId) {
    try {
      const res = await api.get(`/documents/${docId}/print`, { responseType: 'text' });
      const printWindow = window.open('', '_blank');
      printWindow.document.open();
      printWindow.document.write(res.data);
      printWindow.document.close();
      printWindow.focus();
      // The returned HTML may auto-trigger window.print() (server-side), otherwise user can print manually
    } catch (e) {
      console.error(e);
      alert('Print failed');
    }
  }

  useEffect(() => { if (user?.vendorId) loadDocs(); }, [user]);

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <h1 className="text-2xl font-semibold">Vendor Dashboard</h1>
        <DocumentUploader vendorId={user.vendorId} onUploaded={() => loadDocs()} />

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-medium mb-3">My Documents</h2>
          <div className="divide-y">
            {docs.map(d => (
              <div key={d.id} className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-medium">{d.originalname}</div>
                  <div className="text-sm text-gray-500">{d.category} · {d.status}</div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => downloadDoc(d)} className="text-sky-600">Download</button>
                  <button onClick={() => printDoc(d.id)} className="text-sky-600">Print</button>
                </div>
              </div>
            ))}
            {!docs.length && <div className="text-sm text-gray-500 p-3">No documents yet</div>}
          </div>
        </div>
      </div>
    </>
  );
}
