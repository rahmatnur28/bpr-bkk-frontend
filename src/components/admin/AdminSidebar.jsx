// File: frontend/src/components/admin/AdminSidebar.jsx
import { NavLink } from 'react-router-dom';
import { FiGrid, FiBriefcase, FiFileText, FiMessageSquare } from 'react-icons/fi';

export default function AdminSidebar() {
  const navLinkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
      isActive
        ? 'bg-sky-600 text-white'
        : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-slate-200">
        <h1 className="text-lg font-bold">BPR Grogol CMS</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/admin/dashboard" className={navLinkClasses}>
          <FiGrid />
          <span>Dasbor</span>
        </NavLink>
        <NavLink to="/admin/services" className={navLinkClasses}>
          <FiBriefcase />
          <span>Layanan</span>
        </NavLink>
        <NavLink to="/admin/posts" className={navLinkClasses}>
          <FiFileText />
          <span>Berita</span>
        </NavLink>
        <NavLink to="/admin/contacts" className={navLinkClasses}>
          <FiMessageSquare />
          <span>Pesan Masuk</span>
        </NavLink>
      </nav>
    </aside>
  );
}