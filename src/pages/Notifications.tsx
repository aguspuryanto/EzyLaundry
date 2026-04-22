import { useState } from 'react';
import { Send, BellRing, Users, UserCheck } from 'lucide-react';
import { toast } from 'sonner';

export default function Notifications() {
  const [target, setTarget] = useState<'customers' | 'employees'>('customers');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tokens: ['dummy_token_for_demo'], // In reality, fetch from database based on target
          title,
          body,
        })
      });
      const data = await response.json();
      if (data.warning) {
         toast.success('Pesan Simulasi Terkirim: ' + data.warning);
      } else if (response.ok) {
         toast.success('Notifikasi berhasil dikirim!');
      } else {
         toast.error('Gagal: ' + data.error);
      }
      setTitle('');
      setBody('');
    } catch (err: any) {
      toast.error('Terjadi kesalahan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col bg-slate-50">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Pusat Notifikasi</h1>
      
      <div className="flex p-1 bg-slate-200/50 rounded-2xl mb-8">
        <button 
          onClick={() => setTarget('customers')}
          className={`flex-1 flex justify-center items-center gap-2 py-3 text-sm font-medium rounded-xl transition-all ${target === 'customers' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
        >
          <Users size={16} /> Pelanggan
        </button>
        <button 
          onClick={() => setTarget('employees')}
          className={`flex-1 flex justify-center items-center gap-2 py-3 text-sm font-medium rounded-xl transition-all ${target === 'employees' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
        >
          <UserCheck size={16} /> Karyawan
        </button>
      </div>

      <form onSubmit={handleSend} className="flex-1 flex flex-col gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2">
            <BellRing size={24} />
          </div>
          
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">Judul Notifikasi</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={target === 'customers' ? "Contoh: Promo Akhir Pekan!" : "Contoh: Jadwal Shift Baru"}
              className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">Pesan Notifikasi</label>
            <textarea 
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Tulis pesan lengkap di sini..."
              rows={4}
              className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
              required
            />
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading || !title || !body}
          className="mt-auto py-4 bg-blue-600 text-white font-bold rounded-2xl flex justify-center items-center gap-2 shadow-lg shadow-blue-600/30 hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
        >
          <Send size={18} />
          {loading ? 'Mengirim...' : 'Kirim Push Notification'}
        </button>
      </form>
    </div>
  );
}
