// import React, { useState } from 'react';
// import api from '../api/api';

// export default function DocumentUploader({ vendorId, onUploaded }) {
//   const [file, setFile] = useState(null);
//   const [category, setCategory] = useState('invoice');

//   async function submit(e) {
//     e.preventDefault();
//     if (!file) { alert('Select a file'); return; }
//     const fd = new FormData();
//     fd.append('file', file);
//     fd.append('category', category);
//     if (vendorId) fd.append('vendorId', vendorId);
//     const res = await api.post('/documents/upload', fd);
//     onUploaded && onUploaded(res.data.doc);
//   }

//   return (
//     <form onSubmit={submit} className="p-4 border rounded">
//       <label className="block mb-2">Category</label>
//       <select value={category} onChange={e=>setCategory(e.target.value)} className="mb-2 p-2 border">
//         <option value="invoice">Invoice</option>
//         <option value="report">Report</option>
//         <option value="certificate">Certificate</option>
//         <option value="agreement">Agreement</option>
//       </select>
//       <input type="file" onChange={e=>setFile(e.target.files[0])} className="block mb-2"/>
//       <button className="bg-green-600 p-2 text-white rounded">Upload</button>
//     </form>
//   );
// }










// frontend/src/components/DocumentUploader.jsx
import React, { useState } from 'react';
import api from '../api/api';

export default function DocumentUploader({ vendorId, onUploaded }) {
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState('invoice');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!file) { alert('Select a file'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('category', category);
      if (vendorId) fd.append('vendorId', vendorId);
      const res = await api.post('/documents/upload', fd);
      onUploaded && onUploaded(res.data.doc);
      setFile(null);
      alert('Uploaded successfully');
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="bg-white shadow rounded p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full p-2 border rounded">
            <option value="invoice">Invoice</option>
            <option value="report">Report</option>
            <option value="certificate">Certificate</option>
            <option value="agreement">Agreement</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">File</label>
          <input type="file" onChange={e=>setFile(e.target.files[0])} className="block w-full" />
          {file && <div className="text-sm mt-2 text-gray-600">Selected: {file.name}</div>}
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:opacity-95">
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </div>
    </form>
  );
}




