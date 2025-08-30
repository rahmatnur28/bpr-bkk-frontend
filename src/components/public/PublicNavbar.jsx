import { NavLink } from 'react-router-dom';
export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <NavLink to="/" className="font-bold text-lg">BPR BKK Grogol</NavLink>
        <nav className="flex gap-6 text-sm">
          <NavLink to="/" className="text-slate-600 hover:text-black">Beranda</NavLink>
          <NavLink to="/layanan" className="text-slate-600 hover:text-black">Produk</NavLink>
          <NavLink to="/berita" className="text-slate-600 hover:text-black">Berita</NavLink>
          <NavLink to="/kontak" className="text-slate-600 hover:text-black">Kontak</NavLink>
        </nav>
      </div>
    </header>
  );
}