// File: frontend/src/pages/admin/Contacts.jsx
import { useEffect, useState } from 'react';
import { contactsAPI } from '../../lib/api';
import ContactDetail from '../../components/admin/ContactDetail';
import { FiEye, FiTrash2, FiCheckCircle, FiCircle } from 'react-icons/fi';

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);

  async function loadContacts() {
    setLoading(true);
    try {
      const data = await contactsAPI.getAll();
      setContacts(data.contacts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadContacts(); }, []);

  async function handleToggleRead(contact) {
    try {
      await contactsAPI.update(contact.id, { isRead: !contact.isRead });
      loadContacts();
    } catch (error) {
      alert('Gagal mengubah status pesan!');
    }
  }

  async function handleDelete(contactId, name) {
    if (window.confirm(`Yakin ingin menghapus pesan dari "${name}"?`)) {
      try {
        await contactsAPI.remove(contactId);
        loadContacts();
      } catch (error) {
        alert('Gagal menghapus pesan!');
      }
    }
  }

  if (loading) return <div>Memuat data pesan masuk...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manajemen Pesan Masuk</h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-4">Nama Pengirim</th>
              <th className="p-4">Pesan (Singkat)</th>
              <th className="p-4">Diterima</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(contact => (
              <tr key={contact.id} className={`border-b hover:bg-slate-50 ${!contact.isRead ? 'font-bold' : ''}`}>
                <td className="p-4">{contact.name}</td>
                <td className="p-4 text-slate-500 max-w-sm truncate">{contact.message}</td>
                <td className="p-4 text-slate-500">{new Date(contact.createdAt).toLocaleDateString()}</td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-1 text-xs rounded-full ${contact.isRead ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                    {contact.isRead ? 'Dibaca' : 'Baru'}
                  </span>
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button onClick={() => setSelectedContact(contact)} className="p-2 border rounded-md hover:bg-slate-100" title="Lihat Detail"><FiEye /></button>
                  <button onClick={() => handleToggleRead(contact)} className="p-2 border rounded-md hover:bg-slate-100" title={contact.isRead ? 'Tandai Belum Dibaca' : 'Tandai Sudah Dibaca'}>
                    {contact.isRead ? <FiCircle /> : <FiCheckCircle />}
                  </button>
                  <button onClick={() => handleDelete(contact.id, contact.name)} className="p-2 border rounded-md text-red-600 hover:bg-red-50" title="Hapus"><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedContact && (
        <ContactDetail 
          contact={selectedContact}
          onClose={() => setSelectedContact(null)}
        />
      )}
    </div>
  );
}