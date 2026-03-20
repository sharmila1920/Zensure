import { NavLink, useLocation } from 'react-router-dom';
import { Home, Wallet, FileCheck, Navigation } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/tracking', icon: Navigation, label: 'Tracking' },
  { to: '/claims', icon: FileCheck, label: 'Claims' },
  { to: '/wallet', icon: Wallet, label: 'Wallet' },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t z-50 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around py-2 max-w-lg mx-auto">
        {tabs.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors ${
                active ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
