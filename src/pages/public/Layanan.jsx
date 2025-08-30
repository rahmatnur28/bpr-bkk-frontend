// File: frontend/src/pages/public/Layanan.jsx
// ...
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { apiClient } from '../../lib/api';

export default function Layanan() {
  const [services, setServices] = useState([]);
  useEffect(() => {
    apiClient.get('/services').then(res => setServices(res.data.services));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Produk & Layanan Kami</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(s => (
          <Link key={s.id} to={`/layanan/${s.slug}`} className="group rounded-xl border block overflow-hidden hover:shadow-lg transition-shadow">
            {s.imageUrl ? ( // Tampilkan gambar jika ada
                <img src={`${import.meta.env.VITE_BACKEND_URL}${s.imageUrl}`} alt={s.name} className="h-40 w-full object-cover" />
              ) : (
                <div className="h-40 w-full bg-slate-200 flex items-center justify-center text-slate-400">
                  Tidak ada gambar
                </div>
              )}
            <div className="p-4">
              <div className="text-xs uppercase text-slate-500">{s.category?.name}</div>
              <div className="font-semibold text-lg group-hover:text-sky-600">{s.name}</div>
              <p className="text-sm text-slate-600 mt-1 line-clamp-2">{s.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}