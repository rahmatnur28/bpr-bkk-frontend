// File: frontend/src/pages/admin/AdminLayout.jsx
import { useEffect, useState } from 'react';
import { Outlet, Navigate, useNavigate } from 'react-router-dom';
import { authAPI } from '../../lib/api';
import AdminSidebar from '../../components/admin/AdminSidebar'; // <-- Impor Sidebar
import AdminHeader from '../../components/admin/AdminHeader'; // <-- Impor Header

export default function AdminLayout() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    authAPI.getProfile()
      .then(data => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    try {
      await authAPI.logout();
      // Arahkan ke halaman login setelah berhasil logout
      navigate('/admin/login', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Gagal untuk logout.');
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Memuat...</div>;
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar di sebelah kiri */}
      <AdminSidebar />

      {/* Konten Utama di sebelah kanan */}
      <div className="flex-1 flex flex-col">
        <AdminHeader user={user} onLogout={handleLogout} />
        <main className="flex-1 p-4 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}