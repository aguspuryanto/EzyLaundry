import { useAuth } from '../components/AuthProvider';
import { LogIn } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export default function Login() {
  const { user, signIn } = useAuth();

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mobile-container flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="w-full max-w-sm glass-morphism rounded-3xl p-8 flex flex-col items-center text-center shadow-xl border border-white/40">
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-600/20 rotate-3">
          <LogIn size={40} />
        </div>
        
        <h1 className="text-3xl font-bold bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-2">
          EzyLaundry
        </h1>
        <p className="text-slate-500 text-sm mb-8">
          Sistem Manajemen Laundry Modern. Absensi, Point of Sale, dan Penggajian.
        </p>
        
        <button
          onClick={signIn}
          className="w-full py-4 bg-white text-slate-700 font-semibold rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center gap-3 hover:bg-slate-50 transition-all active:scale-95"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
          Mulai dengan Google
        </button>
      </div>
    </div>
  );
}
