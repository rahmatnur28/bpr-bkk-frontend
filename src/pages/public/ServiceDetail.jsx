import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiClient } from '../../lib/api';

export default function ServiceDetail() {
  const { slug } = useParams(); // Mengambil slug dari URL
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get(`/services/${slug}`)
      .then(res => setService(res.data.service))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div>Memuat layanan...</div>;
  if (!service) return <div>Layanan tidak ditemukan.</div>;

  return (
    <div>
      {service.imageUrl && ( // Tampilkan gambar di bagian atas
        <img 
          src={`${import.meta.env.VITE_BACKEND_URL}${service.imageUrl}`} 
          alt={service.name} 
          className="w-full h-80 object-cover rounded-lg mb-6" 
        />
      )}
      <h1 className="text-4xl font-bold">{service.name}</h1>
      <p className="text-slate-600 mt-2 text-lg">{service.summary}</p>
      {service.content && (
        <div 
          className="prose max-w-none mt-6" 
          dangerouslySetInnerHTML={{ __html: service.content }} 
        />
      )}
    </div>
  );
}