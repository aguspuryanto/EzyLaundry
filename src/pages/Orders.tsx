import { useState } from 'react';
import { Plus, Search } from 'lucide-react';

export default function Orders() {
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-6 pb-2">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Manajemen Pesanan</h1>
        
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Cari nama pelanggan..." 
            className="w-full bg-white border-none rounded-2xl pl-12 pr-4 py-4 text-sm shadow-sm ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-slate-200/50 rounded-2xl mb-4">
          <button 
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-2 text-sm font-medium rounded-xl transition-all ${activeTab === 'active' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Aktif
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            className={`flex-1 py-2 text-sm font-medium rounded-xl transition-all ${activeTab === 'completed' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Selesai
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 pt-2 overflow-y-auto">
        <div className="flex flex-col gap-4">
          {/* List orders */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-3">
               <div>
                 <span className="text-xs font-semibold px-2 py-1 bg-yellow-50 text-yellow-600 rounded-md">Proses</span>
                 <p className="mt-2 font-semibold text-slate-900">#ORD-001</p>
               </div>
               <div className="text-right">
                 <p className="text-sm font-semibold text-blue-600">Rp 25.000</p>
                 <span className="text-[10px] text-red-500 font-medium">Belum Lunas</span>
               </div>
            </div>
            <p className="text-sm text-slate-700 font-medium pb-2">Bapak Budi</p>
            <div className="flex justify-between items-center pt-3 border-t border-slate-50">
               <p className="text-xs text-slate-500">3 Kg • Reguler • Lavender</p>
               <p className="text-xs text-slate-400">Besok, 12:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button className="absolute bottom-24 right-6 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all">
        <Plus size={24} />
      </button>
    </div>
  );
}
