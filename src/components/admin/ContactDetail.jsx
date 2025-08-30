// File: frontend/src/components/admin/ContactDetail.jsx
import { FiMail, FiPhone, FiUser, FiClock } from 'react-icons/fi';

export default function ContactDetail({ contact, onClose }) {
  if (!contact) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-xl">
        <div className="p-5 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Detail Pesan Masuk</h2>
          <button onClick={onClose} className="px-3 py-1 text-sm border rounded-md hover:bg-slate-100">Tutup</button>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3"><FiUser className="text-slate-500" /> <strong>{contact.name}</strong></div>
          <div className="flex items-center gap-3"><FiPhone className="text-slate-500" /> {contact.phone || '-'}</div>
          <div className="flex items-center gap-3"><FiMail className="text-slate-500" /> {contact.email || '-'}</div>
          <div className="flex items-center gap-3"><FiClock className="text-slate-500" /> {new Date(contact.createdAt).toLocaleString()}</div>
          <div className="pt-2">
            <p className="text-sm font-medium text-slate-600 mb-2">Isi Pesan:</p>
            <div className="p-3 bg-slate-50 border rounded-md whitespace-pre-wrap text-sm">{contact.message}</div>
          </div>
        </div>
      </div>
    </div>
  );
}