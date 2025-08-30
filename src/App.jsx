// File: frontend/src/App.jsx

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Impor Layout dan Halaman
import AdminLayout from './pages/admin/AdminLayout';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Services from './pages/admin/Services';
import Posts from './pages/admin/Posts';
import Contacts from './pages/admin/Contacts';
import PublicLayout from './components/public/PublicLayout';
import Home from './pages/public/Home';
import ServiceDetail from './pages/public/ServiceDetail';
import PostDetail from './pages/public/PostDetail';
import Layanan from './pages/public/Layanan'; // <-- Impor baru
import Berita from './pages/public/Berita';   // <-- Impor baru
import Kontak from './pages/public/Kontak';

// Halaman publik placeholder
const PublicHome = () => <div className="p-4">Ini adalah halaman publik.</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*
          =================================
          RUTE PUBLIK (Tidak Perlu Login)
          =================================
        */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="layanan" element={<Layanan />} />
          <Route path="layanan/:slug" element={<ServiceDetail />} />
          <Route path="berita" element={<Berita />} />
          <Route path="berita/:slug" element={<PostDetail />} />
          <Route path="kontak" element={<Kontak />} />
        </Route>

        {/*
          ================================
          RUTE ADMIN (Perlu Login)
          ================================
        */}
        <Route path="/admin/login" element={<Login />} />

        <Route path="/admin" element={<AdminLayout />}>
          {/* Arahkan /admin ke dasbor secara default */}
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="services" element={<Services />} />
          <Route path="posts" element={<Posts />} />
          <Route path="contacts" element={<Contacts />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;