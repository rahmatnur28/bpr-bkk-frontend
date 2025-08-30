import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiClient } from '../../lib/api';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get(`/posts/${slug}`)
      .then(res => setPost(res.data.post))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div>Memuat berita...</div>;
  if (!post) return <div>Berita tidak ditemukan.</div>;

  return (
    <div>
      {post.imageUrl && (
        <img
          src={`${import.meta.env.VITE_BACKEND_URL}${post.imageUrl}`}
          alt={post.title}
          className="w-full h-80 object-cover rounded-lg mb-6"
        />
      )}
      <h1 className="text-4xl font-bold">{post.title}</h1>
      <p className="text-slate-500 mt-2">
        Dipublikasikan pada: {new Date(post.publishedAt).toLocaleDateString()}
      </p>
      <div
        className="prose max-w-none mt-6"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />
    </div>
  );
}