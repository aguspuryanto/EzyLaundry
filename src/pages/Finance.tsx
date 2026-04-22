import { TrendingDown, TrendingUp, Filter } from 'lucide-react';

export default function Finance() {
  return (
    <div className="p-6 h-full pb-20">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Keuangan</h1>
        <button className="p-2 bg-slate-100 rounded-xl text-slate-600">
          <Filter size={18} />
        </button>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg mb-8 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
         <p className="text-sm text-slate-300 mb-1">Saldo Kas Outlet</p>
         <h2 className="text-3xl font-bold mb-6">Rp 4.550.000</h2>
         
         <div className="grid grid-cols-2 gap-4">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
               <TrendingUp size={16} />
             </div>
             <div>
               <p className="text-[10px] text-slate-400 uppercase tracking-wide">Pemasukan</p>
               <p className="text-sm font-semibold">Rp 5.2M</p>
             </div>
           </div>
           
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
               <TrendingDown size={16} />
             </div>
             <div>
               <p className="text-[10px] text-slate-400 uppercase tracking-wide">Pengeluaran</p>
               <p className="text-sm font-semibold">Rp 650K</p>
             </div>
           </div>
         </div>
      </div>

      <h3 className="text-lg font-semibold text-slate-900 mb-4">Pengeluaran Terakhir</h3>
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-4 flex flex-col gap-4">
        {[
          { name: 'Sabun & Parfum', date: 'Hari ini, 10:00', amount: '-Rp 150.000' },
          { name: 'Bayar Listrik', date: 'Kemarin', amount: '-Rp 400.000' },
          { name: 'Kasbon Budi', date: 'Kemarin', amount: '-Rp 100.000' }
        ].map((item, idx) => (
          <div key={idx} className={`flex justify-between items-center ${idx !== 0 ? 'pt-4 border-t border-slate-50' : ''}`}>
            <div>
              <p className="font-semibold text-slate-900 text-sm">{item.name}</p>
              <p className="text-xs text-slate-500">{item.date}</p>
            </div>
            <span className="font-bold text-red-500 text-sm">{item.amount}</span>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-6 py-4 bg-blue-50 text-blue-600 font-bold rounded-2xl border border-blue-100 hover:bg-blue-100 transition-colors">
        Laporan Bulan Ini
      </button>
    </div>
  );
}
