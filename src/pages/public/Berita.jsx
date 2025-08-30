import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiClient } from '../../lib/api';

export default function Berita() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    apiClient.get('/posts').then(res => setPosts(res.data.posts));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Berita & Informasi</h1>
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
              <p className="text-sm text-slate-500 mt-1">{new Date(p.publishedAt).toLocaleDateString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}