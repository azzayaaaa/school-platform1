import { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  ClipboardList, 
  BarChart2, 
  User, 
  Bell,
  Search,
  Settings
} from 'lucide-react';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import StudentDashboard from '../components/student/StudentDashboard';
import StudentSchedule from '../components/student/StudentSchedule';
import StudentHomework from '../components/student/StudentHomework';
import StudentGrades from '../components/student/StudentGrades';
import StudentProfile from '../components/student/StudentProfile';

const NAV = [
  { key: 'dashboard', label: 'Хяналтын самбар', icon: LayoutDashboard },
  { key: 'schedule',  label: 'Хичээлийн хуваарь', icon: Calendar },
  { key: 'homework',  label: 'Гэрийн даалгавар', icon: ClipboardList },
  { key: 'grades',    label: 'Миний дүн',          icon: BarChart2 },
  { key: 'profile',   label: 'Профайл',            icon: User },
];

const CONTENT_MAP = {
  dashboard: { 
    title: 'Сайн байна уу?', 
    subtitle: 'Өнөөдрийн хичээл болон даалгаврын тойм',
    component: StudentDashboard 
  },
  schedule: { 
    title: 'Хичээлийн хуваарь', 
    subtitle: '7 хоногийн цагийн төлөвлөгөө',
    component: StudentSchedule 
  },
  homework: { 
    title: 'Гэрийн даалгавар', 
    subtitle: 'Хийх ёстой болон дууссан даалгаврууд',
    component: StudentHomework 
  },
  grades: { 
    title: 'Суралцах явц', 
    subtitle: 'Улирлын дүн болон голч оноо',
    component: StudentGrades 
  },
  profile: { 
    title: 'Хэрэглэгчийн бүс', 
    subtitle: 'Хувийн мэдээлэл болон тохиргоо',
    component: StudentProfile 
  },
};

export default function StudentPage() {
  const [tab, setTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const ActiveComponent = useMemo(() => CONTENT_MAP[tab].component, [tab]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc]">
      {/* Sidebar Overlay for Mobile */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar
        navItems={NAV}
        activeTab={tab}
        onTabChange={(newTab) => {
          setTab(newTab);
          setMobileOpen(false);
        }}
        mobileOpen={mobileOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden lg:ml-[280px] transition-all duration-300">
        <Header
          title={CONTENT_MAP[tab].title}
          subtitle={CONTENT_MAP[tab].subtitle}
          onMenuClick={() => setMobileOpen(true)}
        >
          {/* Header-т нэмэлт функцууд (хайлт, мэдэгдэл) оруулах боломжтой */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative group">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Хичээл хайх..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm font-bold focus:ring-2 ring-blue-100 outline-none w-64 transition-all"
              />
            </div>
            <button className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-100 text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all cursor-pointer">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-100 text-slate-400 hover:text-blue-600 transition-all cursor-pointer">
              <Settings size={20} />
            </button>
          </div>
        </Header>

        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ActiveComponent onNavigate={setTab} />
            </div>
          </div>
        </main>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
}