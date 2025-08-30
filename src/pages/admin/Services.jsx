// File: frontend/src/pages/admin/Services.jsx
import { useEffect, useState } from 'react';
import { servicesAPI } from '../../lib/api';
import ServiceForm from '../../components/admin/ServiceForm';
import { FiEdit, FiTrash2 } from 'react-icons/fi';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState(null);

  async function loadServices() {
    setLoading(true);
    try {
      const data = await servicesAPI.getAll();
      setServices(data.services);
    } catch (err) {
      console.error(err);
      alert('Gagal memuat data layanan!');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  function handleAddNew() {
    setEditingServiceId(null);
    setIsFormOpen(true);
  }

  function handleEdit(serviceId) {
    setEditingServiceId(serviceId);
    setIsFormOpen(true);
  }

  function handleFormSaved() {
    setIsFormOpen(false);
    setEditingServiceId(null);
    loadServices();
  }

  async function handleDelete(serviceId, serviceName) {
    if (window.confirm(`Apakah Anda yakin ingin menghapus layanan "${serviceName}"?`)) {
      try {
        await servicesAPI.remove(serviceId);
        loadServices();
      } catch (error) {
        console.error(error);
        alert('Gagal menghapus data!');
      }
    }
  }

  if (loading) return <div>Memuat data layanan...</div>;

  // File: frontend/src/pages/admin/Services.jsx

// ... (semua impor dan logika di luar return tetap sama)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manajemen Layanan</h1>
        <button 
          onClick={handleAddNew} 
          className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700"
        >
          + Tambah Layanan
        </button>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              {/* KOLOM BARU: No. */}
              <th className="p-4 w-12">No.</th>
              {/* KOLOM BARU: Gambar */}
              <th className="p-4">Gambar</th>
              <th className="p-4">Nama Layanan</th>
              <th className="p-4">Kategori</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => (
              <tr key={service.id} className="border-b hover:bg-slate-50">
                {/* DATA BARU: Nomor urut */}
                <td className="p-4 text-center text-slate-500">{index + 1}</td>
                {/* DATA BARU: Gambar mini */}
                <td className="p-4">
                  <div className="w-16 h-10 bg-slate-200 rounded-md overflow-hidden flex items-center justify-center">
                    {service.imageUrl ? (
                      <img 
                        src={`${import.meta.env.VITE_BACKEND_URL}${service.imageUrl}`} 
                        alt={service.name} 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <span className="text-xs text-slate-400">No Img</span>
                    )}
                  </div>
                </td>
                <td className="p-4 font-medium">{service.name}</td>
                <td className="p-4 text-slate-500">{service.category?.name || '-'}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${service.isActive ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'}`}>
                    {service.isActive ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button onClick={() => handleEdit(service.id)} className="p-2 border rounded-md text-sm hover:bg-slate-100" title="Edit">
                    <FiEdit />
                  </button>
                  <button onClick={() => handleDelete(service.id, service.name)} className="p-2 border rounded-md text-sm text-red-600 hover:bg-red-50" title="Hapus">
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-6 text-slate-500">
                  Belum ada data layanan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {isFormOpen && (
        <ServiceForm 
          serviceId={editingServiceId}
          onClose={() => setIsFormOpen(false)}
          onSaved={handleFormSaved}
        />
      )}
    </div>
  );
}