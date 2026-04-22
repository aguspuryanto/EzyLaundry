import { useAuth } from '../components/AuthProvider';
import { Package, IndianRupee, Users, BellRing, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="p-6 pb-20">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Halo, {profile?.name?.split(' ')[0]}!</h1>
        <p className="text-sm text-slate-500 capitalize">{profile?.role} di EzyLaundry</p>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Package size={20} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Pesanan Aktif</p>
            <p className="text-xl font-bold text-slate-900">12</p>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
            <IndianRupee size={20} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Pendapatan Hari Ini</p>
            <p className="text-xl font-bold text-slate-900">Rp 450K</p>
          </div>
        </div>
      </div>

      {/* Admin Modules (Only for Owner/Cashier) */}
      {(profile?.role === 'owner' || profile?.role === 'cashier') && (
        <div className="grid grid-cols-3 gap-3 mb-8">
          <button 
            onClick={() => navigate('/customers')}
            className="bg-purple-50 text-purple-700 p-3 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-all"
          >
            <Users size={20} />
            <span className="text-[10px] font-bold">Loyalty Pelanggan</span>
          </button>
          
          <button 
            onClick={() => navigate('/notifications')}
            className="bg-orange-50 text-orange-700 p-3 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-all"
          >
            <BellRing size={20} />
            <span className="text-[10px] font-bold">Kirim Push Notif</span>
          </button>

          <button 
            onClick={() => navigate('/pay/ORD-001')}
            className="bg-slate-900 text-white p-3 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-all"
          >
            <Navigation size={20} />
            <span className="text-[10px] font-bold">Demo Payment</span>
          </button>
        </div>
      )}

      {/* Recent Activity */}
      <section>
        <h2 className="text-lg font-semibold text-slate-900 mb-4 tracking-tight">Pesanan Baru</h2>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-4 flex flex-col gap-4">
          <div className="flex justify-between items-center pb-4 border-b border-slate-50">
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-semibold">
                AN
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">Andi (Reguler)</p>
                <p className="text-xs text-slate-500">3 Kg • Lavender</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-yellow-50 text-yellow-600 text-xs font-medium rounded-full">
              Proses
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-semibold">
                BI
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">Budi (Express)</p>
                <p className="text-xs text-slate-500">2 Kg • Sakura</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
              Selesai
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
