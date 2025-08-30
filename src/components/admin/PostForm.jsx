// File: frontend/src/components/admin/PostForm.jsx
import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { categoriesAPI, postsAPI } from '../../lib/api';

export default function PostForm({ postId, onClose, onSaved }) {
  const { register, handleSubmit, reset, watch } = useForm();
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const isEditMode = Boolean(postId);

  const watchedImage = watch("image");
  useEffect(() => {
    if (watchedImage && watchedImage.length > 0) {
      const file = watchedImage[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  }, [watchedImage]);

  useEffect(() => {
    categoriesAPI.getPostCategories().then(data => setCategories(data.categories || []));
    if (isEditMode) {
      postsAPI.getById(postId).then(data => {
        const post = data.post;
        reset(post);
        if (post.imageUrl) {
          setImagePreview(`${import.meta.env.VITE_BACKEND_URL}${post.imageUrl}`);
        }
      });
    } else {
      reset({ status: 'DRAFT' });
    }
  }, [postId, isEditMode, reset]);

  async function onSubmit(data) {
    setIsSubmitting(true);
    try {
      const payload = {
        title: data.title,
        slug: data.title.toLowerCase().replace(/\s+/g, '-'),
        excerpt: data.excerpt,
        body: data.body,
        status: data.status,
        postCategorySlug: data.postCategorySlug,
      };

      const savedPostResponse = isEditMode
        ? await postsAPI.update(postId, payload)
        : await postsAPI.create(payload);

      if (imageFile) {
        await postsAPI.uploadImage(savedPostResponse.post.id, imageFile);
      }
      onSaved();
    } catch (error) {
      alert('Gagal menyimpan post!');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="p-6 border-b"><h2 className="text-xl font-bold">{isEditMode ? 'Edit Berita' : 'Tambah Berita Baru'}</h2></div>
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* BAGIAN FORM YANG HILANG SEBELUMNYA */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Judul Berita</label>
                <input {...register("title", { required: true })} className="w-full border rounded-md px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm mb-1">Kategori</label>
                <select {...register("postCategorySlug", { required: true })} className="w-full border rounded-md px-3 py-2">
                  <option value="">-- Pilih Kategori --</option>
                  {categories.map(cat => <option key={cat.id} value={cat.slug}>{cat.name}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1">Status</label>
              <select {...register("status")} className="w-full border rounded-md px-3 py-2">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Gambar Berita (Cover)</label>
              <input type="file" {...register("image")} className="w-full border rounded-md px-3 py-2" accept="image/*" />
              {imagePreview && (
                <div className="mt-2 w-32 h-32 border rounded-md overflow-hidden bg-slate-100">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm mb-1">Kutipan (Excerpt)</label>
              <textarea {...register("excerpt")} rows="3" className="w-full border rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label className="block text-sm mb-1">Isi Berita (Body)</label>
              <textarea {...register("body")} rows="8" className="w-full border rounded-md px-3 py-2"></textarea>
            </div>
          </div>
          <div className="p-6 border-t flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md">Batal</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-sky-600 text-white rounded-md disabled:opacity-50">
              {isSubmitting ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}