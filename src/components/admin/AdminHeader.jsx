// File: frontend/src/components/admin/AdminHeader.jsx
export default function AdminHeader({ user, onLogout }) { // <-- Tambahkan onLogout
  return (
    <header className="bg-white p-4 sm:px-6 lg:px-8 border-b border-slate-200">
      <div className="flex justify-end items-center">
        <div>
          <span>Halo, {user.name}</span>
          {/* Tambahkan onClick ke tombol ini */}
          <button
            onClick={onLogout}
            className="ml-4 px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}