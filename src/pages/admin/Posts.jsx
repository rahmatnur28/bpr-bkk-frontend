import { useEffect, useState } from 'react';
import { postsAPI } from '../../lib/api';
import PostForm from '../../components/admin/PostForm';
import { FiEdit, FiTrash2 } from 'react-icons/fi';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState(null);

  async function loadPosts() {
    setLoading(true);
    try {
      const data = await postsAPI.getAll();
      setPosts(data.posts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPosts(); }, []);

  function handleAddNew() {
    setEditingPostId(null);
    setIsFormOpen(true);
  }

  function handleEdit(postId) {
    setEditingPostId(postId);
    setIsFormOpen(true);
  }

  function handleFormSaved() {
    setIsFormOpen(false);
    setEditingPostId(null);
    loadPosts();
  }

  async function handleDelete(postId, title) {
    if (window.confirm(`Yakin ingin menghapus post "${title}"?`)) {
      try {
        await postsAPI.remove(postId);
        loadPosts();
      } catch (error) {
        alert('Gagal menghapus post!');
      }
    }
  }

  if (loading) return <div>Memuat data berita...</div>;

  // File: frontend/src/pages/admin/Posts.jsx

// ... (semua impor dan logika di luar return tetap sama)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manajemen Berita</h1>
        <button onClick={handleAddNew} className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700">
          + Tambah Berita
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
              <th className="p-4">Judul Berita</th>
              <th className="p-4">Kategori</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, index) => (
              <tr key={post.id} className="border-b hover:bg-slate-50">
                {/* DATA BARU: Nomor urut */}
                <td className="p-4 text-center text-slate-500">{index + 1}</td>
                {/* DATA BARU: Gambar mini */}
                <td className="p-4">
                  <div className="w-16 h-10 bg-slate-200 rounded-md overflow-hidden flex items-center justify-center">
                    {post.imageUrl ? (
                      <img 
                        src={`${import.meta.env.VITE_BACKEND_URL}${post.imageUrl}`} 
                        alt={post.title} 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <span className="text-xs text-slate-400">No Img</span>
                    )}
                  </div>
                </td>
                <td className="p-4 font-medium">{post.title}</td>
                <td className="p-4 text-slate-500">{post.category?.name || '-'}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${post.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'}`}>
                    {post.status}
                  </span>
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button onClick={() => handleEdit(post.id)} className="p-2 border rounded-md text-sm hover:bg-slate-100" title="Edit"><FiEdit /></button>
                  <button onClick={() => handleDelete(post.id, post.title)} className="p-2 border rounded-md text-sm text-red-600 hover:bg-red-50" title="Hapus"><FiTrash2 /></button>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-6 text-slate-500">
                  Belum ada data berita.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isFormOpen && (
        <PostForm 
          postId={editingPostId}
          onClose={() => setIsFormOpen(false)}
          onSaved={handleFormSaved}
        />
      )}
    </div>
  );
}