import { Menu, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Header({ title, subtitle, onMenuClick }) {
  const { currentUser } = useAuth();

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
            style={{ background: '#ffffff', borderBottom: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-lg font-bold" style={{ color: '#0f172a' }}>{title}</h1>
          {subtitle && <p className="text-xs" style={{ color: '#94a3b8' }}>{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-xl" style={{ background: '#f8fafc', border: 'none', cursor: 'pointer' }}>
          <Bell size={18} color="#64748b" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: '#dc2626' }} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
               style={{ background: '#1d4ed8' }}>
            {currentUser?.name?.charAt(0)}
          </div>
          <span className="text-sm font-semibold hidden sm:block" style={{ color: '#0f172a' }}>
            {currentUser?.name}
          </span>
        </div>
      </div>
    </header>
  );
}
