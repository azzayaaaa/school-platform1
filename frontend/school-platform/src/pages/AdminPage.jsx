import { useState } from 'react';
import { LayoutDashboard, Users, GraduationCap, BookOpen, Settings } from 'lucide-react';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import AdminDashboard from '../components/admin/AdminDashboard';
import UsersTable from '../components/admin/UsersTable';
import ClassManager from '../components/admin/ClassManager';

const NAV = [
  { key: 'dashboard', label: 'Хяналтын самбар', icon: LayoutDashboard },
  { key: 'students',  label: 'Сурагчид',         icon: GraduationCap },
  { key: 'teachers',  label: 'Багш нар',           icon: Users },
  { key: 'classes',   label: 'Анги бүлэг',         icon: BookOpen },
  { key: 'settings',  label: 'Тохиргоо',           icon: Settings },
];

const TITLES = {
  dashboard: { title: 'Хяналтын самбар',      subtitle: 'Системийн ерөнхий мэдээлэл' },
  students:  { title: 'Сурагчдын удирдлага', subtitle: 'Бүртгэл харах, засах, устгах' },
  teachers:  { title: 'Багш нарын удирдлага', subtitle: 'Багш нарын жагсаалт' },
  classes:   { title: 'Анги бүлэг',           subtitle: 'Ангийн удирдлага' },
  settings:  { title: 'Тохиргоо',            subtitle: 'Системийн тохиргоо' },
};

export default function AdminPage() {
  const [tab, setTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderContent = () => {
    try {
      switch (tab) {
        case 'dashboard': return <AdminDashboard />;
        case 'students':  return <UsersTable type="student" key="students" />;
        case 'teachers':  return <UsersTable type="teacher" key="teachers" />;
        case 'classes':   return <ClassManager />;
        case 'settings':
          return (
            <div className="card animate-slide-in">
              <h3 className="text-base font-bold mb-4" style={{ color: '#0f172a' }}>Системийн тохиргоо</h3>
              <div className="space-y-4">
                {[
                  { label: 'Сургуулийн нэр', value: 'EduMicro Дунд Сургууль' },
                  { label: 'Хичээлийн жил', value: '2024-2025' },
                  { label: 'Хагас жил', value: '2-р хагас жил' },
                  { label: 'Холбоо барих имэйл', value: 'admin@school.mn' },
                ].map(s => (
                  <div key={s.label} className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <label className="text-sm font-semibold" style={{ color: '#374151', minWidth: 180 }}>{s.label}</label>
                    <input className="px-4 py-2 border rounded-xl outline-none focus:border-blue-500 w-full max-w-sm" defaultValue={s.value} />
                  </div>
                ))}
                <button className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold mt-2">Хадгалах</button>
              </div>
            </div>
          );
        default: return <div className="p-10 text-slate-400">Сонголт олдсонгүй</div>;
      }
    } catch (error) {
      console.error("Content Render Error:", error);
      return <div className="p-10 text-red-500 font-bold">Компонент ачааллахад алдаа гарлаа.</div>;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        navItems={NAV}
        activeTab={tab}
        onTabChange={setTab}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col lg:ml-[240px] overflow-hidden">
          <Header
            title={TITLES[tab]?.title}
            subtitle={TITLES[tab]?.subtitle}
            onMenuClick={() => setMobileOpen(true)}
          />
          <main className="flex-1 overflow-y-auto p-5 lg:p-6" style={{ background: '#f1f5f9' }}>
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}