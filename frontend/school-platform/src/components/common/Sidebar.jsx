import { useAuth } from '../../context/AuthContext';
import { BookOpen, LogOut, X } from 'lucide-react';

export default function Sidebar({ navItems, activeTab, onTabChange, mobileOpen, onMobileClose }) {
  const { currentUser, logout } = useAuth();

  const roleLabel = { admin: 'Систем Админ', teacher: 'Багш', student: 'Сурагч' };
  const roleColor  = { admin: '#dc2626', teacher: '#1d4ed8', student: '#16a34a' };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={onMobileClose}
        />
      )}

      <aside
        className="fixed top-0 left-0 h-full z-30 flex flex-col transition-transform duration-300 lg:translate-x-0"
        style={{
          width: '240px',
          background: '#0f172a',
          transform: mobileOpen ? 'translateX(0)' : undefined,
        }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#1d4ed8' }}>
              <BookOpen size={17} color="white" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">EduMicro</span>
          </div>
          <button
            onClick={onMobileClose}
            className="lg:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* User info */}
        <div className="px-4 py-4 mx-3 mt-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2 text-sm font-bold text-white"
               style={{ background: roleColor[currentUser?.role] }}>
            {currentUser?.name?.charAt(0)}
          </div>
          <p className="text-white text-sm font-semibold leading-tight">{currentUser?.name}</p>
          <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-bold"
                style={{ background: roleColor[currentUser?.role] + '22', color: roleColor[currentUser?.role] }}>
            {roleLabel[currentUser?.role]}
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 px-2" style={{ color: '#475569' }}>
            Цэс
          </p>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => { onTabChange(item.key); onMobileClose?.(); }}
                className={`sidebar-link w-full text-left mb-1 ${activeTab === item.key ? 'active' : ''}`}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button onClick={logout} className="sidebar-link w-full text-left" style={{ color: '#dc2626' }}>
            <LogOut size={17} />
            <span>Гарах</span>
          </button>
        </div>
      </aside>
    </>
  );
}
