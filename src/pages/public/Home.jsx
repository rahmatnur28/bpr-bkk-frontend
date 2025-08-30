// File: frontend/src/pages/public/Home.jsx
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { apiClient } from '../../lib/api';

export default function Home() {
  const [services, setServices] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Ambil data layanan
    apiClient.get('/services').then(res => setServices(res.data.services.slice(0, 3))); // Ambil 3 layanan
    // Ambil data berita
    apiClient.get('/posts').then(res => setPosts(res.data.posts));
  }, []);

  return (
    <div className="space-y-12">
      <section className="rounded-2xl border p-10 bg-gradient-to-b from-white to-slate-50 text-center">
        <h1 className="text-4xl font-bold">Solusi Keuangan Terpercaya</h1>
        <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
          Melayani kebutuhan finansial masyarakat dengan produk simpanan dan kredit yang aman dan terpercaya.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Layanan Unggulan</h2>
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
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Berita Terbaru</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(p => (
            <Link key={p.id} to={`/berita/${p.slug}`} className="group rounded-xl border block overflow-hidden hover:shadow-lg transition-shadow">
              {p.imageUrl ? (
                <img src={`${import.meta.env.VITE_BACKEND_URL}${p.imageUrl}`} alt={p.title} className="h-40 w-full object-cover" />
              ) : (
                <div className="h-40 w-full bg-slate-200"></div>
              )}
              <div className="p-4">
                <div className="text-xs uppercase text-slate-500">{p.category?.name}</div>
                <div className="font-semibold text-lg group-hover:text-sky-600">{p.title}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}