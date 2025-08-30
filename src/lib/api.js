// File: frontend/src/lib/api.js
import axios from 'axios';

// TAMBAHKAN 'export' DI SINI
export const apiClient = axios.create({
  baseURL: 'http://localhost:4000/api/v1', // URL base backend Anda
  withCredentials: true,
});

// Kumpulan fungsi untuk otentikasi
export const authAPI = {
  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },
  getProfile: async () => {
    const response = await apiClient.get('/auth/profile');
    return response.data;
  },
  logout: async () => {
    return apiClient.post('/auth/logout');
  },
};

// Kumpulan fungsi untuk layanan
export const servicesAPI = {
  getAll: async () => apiClient.get('/admin/services').then(res => res.data),
  getById: async (id) => apiClient.get(`/admin/services/${id}`).then(res => res.data),
  create: async (data) => apiClient.post('/admin/services', data).then(res => res.data),
  update: async (id, data) => apiClient.put(`/admin/services/${id}`, data).then(res => res.data),
  remove: async (id) => apiClient.delete(`/admin/services/${id}`).then(res => res.data),

  uploadImage: async (id, imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile); // 'image' harus sesuai dengan nama field di Multer ('upload.single('image')')

    const response = await apiClient.put(`/admin/services/${id}/image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

// Kumpulan fungsi untuk berita
export const postsAPI = {
  getAll: async () => apiClient.get('/admin/posts').then(res => res.data),
  getById: async (id) => apiClient.get(`/admin/posts/${id}`).then(res => res.data),
  create: async (data) => apiClient.post('/admin/posts', data).then(res => res.data),
  update: async (id, data) => apiClient.put(`/admin/posts/${id}`, data).then(res => res.data),
  remove: async (id) => apiClient.delete(`/admin/posts/${id}`).then(res => res.data),

  // TAMBAHKAN FUNGSI BARU INI
  uploadImage: async (id, imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    return apiClient.put(`/admin/posts/${id}/image`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(res => res.data);
  },
};

// Kumpulan fungsi untuk kategori
export const categoriesAPI = {
  getServiceCategories: async () => apiClient.get('/admin/categories/services').then(res => res.data),
  getPostCategories: async () => apiClient.get('/admin/categories/posts').then(res => res.data),
};

// Kumpulan fungsi untuk pesan masuk
export const contactsAPI = {
  submit: async (data) => apiClient.post('/contacts', data).then(res => res.data),
  getAll: () => apiClient.get('/admin/contacts').then(res => res.data),
  update: (id, data) => apiClient.put(`/admin/contacts/${id}`, data).then(res => res.data),
  remove: (id) => apiClient.delete(`/admin/contacts/${id}`).then(res => res.data),
};