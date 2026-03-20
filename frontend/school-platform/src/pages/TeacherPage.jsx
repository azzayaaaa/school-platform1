import { useState } from 'react';
import { LayoutDashboard, BookOpen, BarChart2, ClipboardList } from 'lucide-react';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import TeacherDashboard from '../components/teacher/TeacherDashboard';
import MyClasses from '../components/teacher/MyClasses';
import GradeEditor from '../components/teacher/GradeEditor';
import TeacherHomework from '../components/teacher/TeacherHomework';

const NAV = [
  { key: 'dashboard', label: 'Хяналтын самбар', icon: LayoutDashboard },
  { key: 'classes',   label: 'Миний ангиуд',    icon: BookOpen },
  { key: 'grades',    label: 'Дүн оруулах',      icon: BarChart2 },
  { key: 'homework',  label: 'Гэрийн даалгавар', icon: ClipboardList },
];

const TITLES = {
  dashboard: { title: 'Хяналтын самбар',    subtitle: 'Багшийн ерөнхий мэдээлэл' },
  classes:   { title: 'Миний ангиуд',        subtitle: 'Удирдаж буй ангиуд' },
  grades:    { title: 'Дүн оруулах',         subtitle: 'Сурагчдын дүн засах' },
  homework:  { title: 'Гэрийн даалгавар',    subtitle: 'Даалгавар бүртгэх, удирдах' },
};

export default function TeacherPage() {
  const [tab, setTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderContent = () => {
    switch (tab) {
      case 'dashboard': return <TeacherDashboard onNavigate={setTab} />;
      case 'classes':   return <MyClasses />;
      case 'grades':    return <GradeEditor />;
      case 'homework':  return <TeacherHomework />;
      default: return null;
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
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-[240px]">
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
  );
}
