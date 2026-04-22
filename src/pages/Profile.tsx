import { useAuth } from '../components/AuthProvider';
import { LogOut, ChevronRight, UserCircle2, Settings } from 'lucide-react';

export default function Profile() {
  const { profile, signOut } = useAuth();

  return (
    <div className="p-6 h-full flex flex-col bg-slate-50">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Profil Saya</h1>

      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden mb-4 shadow-sm border-4 border-white flex items-center justify-center text-slate-400">
           {profile?.photoURL ? (
             <img src={profile.photoURL} alt="Profil" className="w-full h-full object-cover" />
           ) : (
             <UserCircle2 size={48} />
           )}
        </div>
        <h2 className="text-xl font-bold text-slate-900">{profile?.name}</h2>
        <p className="text-sm text-blue-600 font-medium uppercase tracking-wide bg-blue-50 px-3 py-1 rounded-full mt-2">
          {profile?.role}
        </p>
      </div>

      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 mb-6">
        <div className="p-4 flex items-center justify-between border-b border-slate-50 active:bg-slate-50 transition-colors">
          <div>
             <p className="text-xs text-slate-400 uppercase tracking-wide">Email</p>
             <p className="font-medium text-slate-900">{profile?.email}</p>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </div>
        <div className="p-4 flex items-center justify-between border-b border-slate-50 active:bg-slate-50 transition-colors">
          <div>
             <p className="text-xs text-slate-400 uppercase tracking-wide">No. Handphone</p>
             <p className="font-medium text-slate-900">{profile?.phone || '-'}</p>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </div>
        <div className="p-4 flex items-center justify-between active:bg-slate-50 transition-colors">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
               <Settings size={16} />
             </div>
             <p className="font-medium text-slate-900">Pengaturan Aplikasi</p>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </div>
      </div>

      <div className="mt-auto pt-6">
        <button 
          onClick={signOut}
          className="w-full py-4 bg-red-50 text-red-600 font-bold rounded-2xl border border-red-100 flex items-center justify-center gap-2 hover:bg-red-100 transition-colors active:scale-95"
        >
          <LogOut size={20} />
          Keluar
        </button>
      </div>
    </div>
  );
}
