import { useAuth } from '../../context/AuthContext';
import { students, gradesData, homeworkData } from '../../data/mockData';
import { BookOpen, TrendingUp, CheckSquare, Award } from 'lucide-react';
import StatCard from '../common/StatCard';
import GradeBarChart from '../common/GradeBarChart';

export default function StudentDashboard({ onNavigate }) {
  const { currentUser } = useAuth();

  // 1. Сурагчийг имэйлээр хайж олох
  const student = students.find(s => s.email === currentUser?.email) || students[0];
  
  // 2. Тухайн сурагчийн дүн болон даалгаврын дата
  const myGrades = gradesData[student?.id] || { subjects: [] };
  const myHW = homeworkData.filter(h => h.teacher === student?.teacher || true); // Жишээ дата
  
  const pendingHW = myHW.filter(h => h.status === 'pending').length;
  const doneHW = myHW.filter(h => h.status === 'done').length;

  const gpaColor = (gpa) => {
    if (gpa >= 90) return '#16a34a'; // A
    if (gpa >= 75) return '#2563eb'; // B, C
    if (gpa >= 60) return '#d97706'; // D
    return '#dc2626'; // F
  };

  return (
    <div className="animate-slide-in pb-8">
      {/* Hero card */}
      <div className="mb-6 rounded-3xl p-6 relative overflow-hidden shadow-2xl shadow-blue-900/20"
           style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/10 rounded-full -ml-10 -mb-10 blur-2xl" />
        
        <div className="relative flex flex-col md:flex-row md:items-center gap-6">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-white flex-shrink-0"
               style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
            {student?.name?.charAt(0)}
          </div>
          
          <div className="flex-1">
            <h2 className="text-white font-black text-2xl tracking-tight">{student?.name}</h2>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {student?.class} АНГИ
              </span>
              <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-slate-700/50 text-slate-300 border border-slate-600/50">
                ID: {student?.studentId}
              </span>
            </div>
          </div>

          <div className="md:text-right bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="text-4xl font-black mb-0" style={{ color: gpaColor(student?.gpa || 0) }}>
              {student?.gpa}
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Дундаж GPA</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Ирц" value={`${student?.attendance}%`} subtitle="Нийт ирц" icon={Award} color="#10b981" />
        <StatCard title="GPA" value={student?.gpa} subtitle="Сүүлийн дүн" icon={TrendingUp} color="#3b82f6" />
        <StatCard title="Хүлээгдэж буй" value={pendingHW} subtitle="Даалгавар" icon={BookOpen} color="#ef4444" />
        <StatCard title="Дууссан" value={doneHW} subtitle="Даалгавар" icon={CheckSquare} color="#f59e0b" />
      </div>

      {/* Chart Section */}
      {myGrades.subjects.length > 0 && (
        <div className="mb-8 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <GradeBarChart data={myGrades.subjects} title="Миний хичээлүүдийн үзүүлэлт" />
        </div>
      )}

      {/* Navigation Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Хуваарь',       key: 'schedule',  color: '#2563eb', bg: '#eff6ff', icon: '📅' },
          { label: 'Даалгавар',     key: 'homework',  color: '#dc2626', bg: '#fef2f2', icon: '📝' },
          { label: 'Дүн',           key: 'grades',    color: '#16a34a', bg: '#f0fdf4', icon: '📊' },
          { label: 'Профайл',       key: 'profile',   color: '#d97706', bg: '#fffbeb', icon: '👤' },
        ].map(item => (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
            className="group p-5 rounded-3xl text-center transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200 border-none cursor-pointer bg-white"
            style={{ border: `1px solid ${item.bg}` }}
          >
            <div className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center text-xl transition-transform group-hover:scale-110"
                 style={{ background: item.bg }}>
              {item.icon}
            </div>
            <p className="text-xs font-black uppercase tracking-tighter" style={{ color: item.color }}>{item.label}</p>
          </button>
        ))}
      </div>
    </div>
  );
}