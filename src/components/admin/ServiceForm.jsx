// File: frontend/src/components/admin/ServiceForm.jsx
import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { categoriesAPI, servicesAPI } from '../../lib/api';

export default function ServiceForm({ serviceId, onClose, onSaved }) {
  const { register, handleSubmit, reset, watch, setValue } = useForm();
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null); // State untuk preview gambar
  const [imageFile, setImageFile] = useState(null);       // State untuk file gambar yang dipilih

  const isEditMode = Boolean(serviceId);

  // Watcher untuk perubahan file input
  const watchedImage = watch("image"); 
  useEffect(() => {
    if (watchedImage && watchedImage.length > 0) {
      const file = watchedImage[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  }, [watchedImage]);

  useEffect(() => {
    categoriesAPI.getServiceCategories().then(data => setCategories(data.categories));

    if (isEditMode) {
      servicesAPI.getById(serviceId).then(data => {
        const service = data.service;
        service.isFeatured = String(service.isFeatured);
        reset(service);
        // Jika ada imageUrl yang sudah tersimpan, tampilkan sebagai preview
        if (service.imageUrl) {
          setImagePreview(`${import.meta.env.VITE_BACKEND_URL}${service.imageUrl}`);
        }
      });
    } else {
      reset({ isActive: true, isFeatured: 'false' });
      setImagePreview(null); // Reset preview saat tambah baru
      setImageFile(null);
    }
  }, [serviceId, isEditMode, reset]);

  async function onSubmit(data) {
    setIsSubmitting(true);
    try {
      // 1. Siapkan payload data teks
      const payload = {
        name: data.name,
        slug: data.name.toLowerCase().replace(/\s+/g, '-'),
        summary: data.summary,
        content: data.content,
        isActive: data.isActive,
        isFeatured: data.isFeatured === 'true',
        serviceCategorySlug: data.serviceCategorySlug,
      };

      // 2. Simpan data teks dan dapatkan ID dari service yang baru disimpan/diupdate
      let savedService;
      if (isEditMode) {
        savedService = await servicesAPI.update(serviceId, payload);
      } else {
        savedService = await servicesAPI.create(payload);
      }

      // 3. JIKA ADA FILE GAMBAR, UPLOAD GAMBAR TERSEBUT
      // Ini adalah bagian yang hilang
      if (imageFile) {
        // Gunakan ID dari service yang baru saja kita simpan
        await servicesAPI.uploadImage(savedService.service.id, imageFile);
      }

      // 4. Panggil onSaved() setelah semua proses selesai
      onSaved();
      
    } catch (error) {
      console.error(error);
      const errorMessage = error.response?.data?.message || 'Gagal menyimpan data!';
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">{isEditMode ? 'Edit Layanan' : 'Tambah Layanan Baru'}</h2>
          </div>
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Nama Layanan</label>
                <input {...register("name", { required: true })} className="w-full border rounded-md px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm mb-1">Kategori</label>
                <select {...register("serviceCategorySlug", { required: true })} className="w-full border rounded-md px-3 py-2">
                  <option value="">-- Pilih Kategori --</option>
                  {categories.map(cat => <option key={cat.id} value={cat.slug}>{cat.name}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1">Ringkasan (Summary)</label>
              <textarea {...register("summary")} rows="3" className="w-full border rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label className="block text-sm mb-1">Konten Lengkap</label> {/* Tambah field konten */}
              <textarea {...register("content")} rows="6" className="w-full border rounded-md px-3 py-2"></textarea>
            </div>
            <div>
              <label className="block text-sm mb-1">Gambar Layanan</label>
              <input type="file" {...register("image")} className="w-full border rounded-md px-3 py-2" accept="image/*" />
              {imagePreview && (
                <div className="mt-2 w-32 h-32 border rounded-md overflow-hidden bg-slate-100 flex items-center justify-center">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <div className="flex gap-8">
                <label className="flex items-center gap-2">
                  <input type="checkbox" {...register("isActive")} /> Aktif
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" {...register("isFeatured")} value="true" /> Featured
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" {...register("isFeatured")} value="false" /> Tidak Featured
                </label>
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