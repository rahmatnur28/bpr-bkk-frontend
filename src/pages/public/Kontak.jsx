import { useForm } from 'react-hook-form';
import { contactsAPI } from '../../lib/api';

export default function Kontak() {
  const { register, handleSubmit, reset } = useForm();

  async function onSubmit(data) {
    try {
      await contactsAPI.submit(data);
      alert('Terima kasih! Pesan Anda telah terkirim.');
      reset();
    } catch (error) {
      alert('Maaf, terjadi kesalahan saat mengirim pesan.');
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Hubungi Kami</h1>
      <p className="text-slate-600 mb-6">Ada pertanyaan atau butuh informasi? Silakan isi formulir di bawah ini.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 max-w-xl">
        <input {...register("name", { required: true })} className="border rounded-lg px-3 py-2" placeholder="Nama Lengkap" />
        <input {...register("phone")} className="border rounded-lg px-3 py-2" placeholder="Nomor Telepon" />
        <input {...register("email")} className="border rounded-lg px-3 py-2" placeholder="Alamat Email" />
        <textarea {...register("message", { required: true })} className="border rounded-lg px-3 py-2" rows={5} placeholder="Pesan Anda" />
        <input type="hidden" value="/kontak" {...register("sourcePage")} />
        <button className="px-5 py-2.5 rounded-lg bg-sky-600 text-white hover:bg-sky-700 w-fit">Kirim Pesan</button>
      </form>
    </div>
  );
}