import { useAuth } from '../../context/AuthContext';
import { teachers, classes, students } from '../../data/mockData';
import { Users, BookOpen, GraduationCap, TrendingUp } from 'lucide-react';
import StatCard from '../common/StatCard';

export default function TeacherDashboard({ onNavigate }) {
  const { currentUser } = useAuth();

  // 1. ID-аар биш EMAIL-ээр хайх нь илүү найдвартай
  // Хэрэв олдохгүй бол эхний багшийг fallback болгож авна
  const teacher = teachers.find(t => t.email === currentUser?.email) || teachers[0];

  // 2. Ангиудыг шүүх (teacher?.classes нь ['10А', '10Б'] гэх мэт утгатай байгаа)
  const myClasses = classes.filter(c => teacher?.classes?.includes(c.name));

  // 3. Сурагчдыг шүүх
  const myStudents = students.filter(s => teacher?.classes?.includes(s.class));

  const avgGpa = myStudents.length
    ? (myStudents.reduce((a, s) => a + s.gpa, 0) / myStudents.length).toFixed(1)
    : '-';

  return (
    <div className="animate-slide-in">
      {/* Welcome Section */}
      <div className="mb-6 p-5 rounded-2xl flex items-center gap-4"
           style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)' }}>
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
             style={{ background: 'rgba(255,255,255,0.2)' }}>
          {teacher?.name?.charAt(0)}
        </div>
        <div>
          <p className="text-white font-bold text-lg">{teacher?.name}</p>
          <p style={{ color: '#93c5fd' }} className="text-sm">
            {teacher?.subject} · {teacher?.qualification}
          </p>
          <p style={{ color: '#bfdbfe' }} className="text-xs mt-0.5">
            Туршлага: {teacher?.experience} жил
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Анги бүлэг" value={myClasses.length} subtitle="Удирддаг анги" icon={BookOpen} color="#1d4ed8" />
        <StatCard title="Нийт сурагч" value={myStudents.length} subtitle="Миний ангиуд" icon={Users} color="#dc2626" />
        <StatCard title="Дундаж GPA" value={avgGpa} subtitle="Сурагчдын" icon={TrendingUp} color="#16a34a" />
        <StatCard title="Хичээл" value={teacher?.subject || '-'} subtitle="Заах хичээл" icon={GraduationCap} color="#d97706" />
      </div>

      {/* My Classes List */}
      <div className="mb-6">
        <h3 className="text-sm font-bold mb-3" style={{ color: '#0f172a' }}>Миний ангиуд</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {myClasses.map(cls => {
            const clsStudents = students.filter(s => s.class === cls.name);
            const clsAvg = clsStudents.length
              ? (clsStudents.reduce((a, s) => a + s.gpa, 0) / clsStudents.length).toFixed(1)
              : '-';
            return (
              <div key={cls.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm cursor-pointer transition-transform hover:scale-[1.01]"
                   onClick={() => onNavigate('classes')}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold"
                       style={{ background: '#dbeafe', color: '#1d4ed8' }}>
                    {cls.name}
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: '#0f172a' }}>{cls.name} анги</p>
                    <p className="text-xs" style={{ color: '#94a3b8' }}>Өрөө {cls.room}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-2.5 rounded-xl text-center" style={{ background: '#f8fafc' }}>
                    <p className="text-xl font-bold" style={{ color: '#1d4ed8' }}>{clsStudents.length}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>Сурагч</p>
                  </div>
                  <div className="p-2.5 rounded-xl text-center" style={{ background: '#f8fafc' }}>
                    <p className="text-xl font-bold" style={{ color: '#16a34a' }}>{clsAvg}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>Дундаж</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Student List Table-ish UI */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-sm font-bold mb-4" style={{ color: '#0f172a' }}>Сурагчдын жагсаалт</h3>
        <div className="space-y-2">
          {myStudents.slice(0, 5).map(stu => (
            <div key={stu.id} className="flex items-center justify-between p-3 rounded-xl"
                 style={{ background: '#f8fafc', border: '1px solid #f1f5f9' }}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                     style={{ background: '#1d4ed8' }}>
                  {stu.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: '#0f172a' }}>{stu.name}</p>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>{stu.class} анги · {stu.studentId}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold" style={{ color: '#1d4ed8' }}>{stu.gpa}</p>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>GPA</p>
                </div>
                <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold hover:border-blue-500 hover:text-blue-500 transition-colors" 
                        onClick={() => onNavigate('grades')}>
                  Дүн
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}