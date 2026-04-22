import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, ClipboardList, Clock, Wallet, UserCircle } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { cn } from '../lib/utils';
import { Toaster } from 'sonner';

export default function Layout() {
  const { profile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', path: '/', icon: Home, roles: ['owner', 'cashier', 'employee'] },
    { label: 'Orders', path: '/orders', icon: ClipboardList, roles: ['owner', 'cashier', 'employee'] },
    { label: 'Absen', path: '/attendance', icon: Clock, roles: ['owner', 'cashier', 'employee'] },
    { label: 'Finance', path: '/finance', icon: Wallet, roles: ['owner', 'cashier'] },
    { label: 'Profile', path: '/profile', icon: UserCircle, roles: ['owner', 'cashier', 'employee'] },
  ];

  const visibleNavs = navItems.filter(item => profile?.role && item.roles.includes(profile.role));

  return (
    <div className="mobile-container overflow-hidden flex flex-col bg-slate-50">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 w-full glass-morphism rounded-t-3xl pb-safe flex justify-between px-6 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50">
        {visibleNavs.map((item) => {
          const isActive = location.pathname === item.path || 
                           (item.path !== '/' && location.pathname.startsWith(item.path));
          const Icon = item.icon;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center gap-1 transition-colors duration-200",
                isActive ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <div className={cn(
                "p-2 rounded-2xl transition-all duration-200",
                isActive ? "bg-blue-50" : "bg-transparent"
              )}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={cn(
                "text-[10px] font-medium tracking-wide",
                isActive ? "text-blue-600" : "text-slate-500"
              )}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
      <Toaster position="top-center" richColors />
    </div>
  );
}
