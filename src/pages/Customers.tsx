import { useState } from 'react';
import { Search, Gift, Award, Plus } from 'lucide-react';
import { Customer } from '../types';

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 'cus_1',
      name: 'Bapak Andi',
      phone: '08123456789',
      address: 'Jl. Merdeka No. 10',
      totalOrders: 5,
      loyaltyPoints: 120,
    },
    {
      id: 'cus_2',
      name: 'Ibu Rina',
      phone: '08198765432',
      address: 'Perumahan Asri Blok C',
      totalOrders: 12,
      loyaltyPoints: 450,
    }
  ]);

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-6 pb-2">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Pelanggan & Loyalty</h1>
        
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Cari pelanggan..." 
            className="w-full bg-white border-none rounded-2xl pl-12 pr-4 py-4 text-sm shadow-sm ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex-1 p-6 pt-2 overflow-y-auto">
        <div className="flex flex-col gap-4">
          {customers.map(c => (
            <div key={c.id} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-start mb-2">
                 <div>
                   <p className="font-bold text-slate-900">{c.name}</p>
                   <p className="text-xs text-slate-500">{c.phone}</p>
                 </div>
                 <div className="flex bg-yellow-50 text-yellow-600 px-3 py-1 rounded-full items-center gap-1">
                   <Award size={14} />
                   <span className="text-xs font-bold">{c.loyaltyPoints} Pts</span>
                 </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-slate-50 mt-4">
                 <p className="text-xs text-slate-500 font-medium">Total Pesanan: {c.totalOrders}</p>
                 <button 
                  className="text-xs font-bold text-blue-600 flex items-center gap-1 bg-blue-50 px-3 py-2 rounded-xl"
                  onClick={() => alert(`Reedem points for ${c.name}`)}
                 >
                   <Gift size={14} /> Redeem
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="absolute bottom-24 right-6 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all">
        <Plus size={24} />
      </button>
    </div>
  );
}
