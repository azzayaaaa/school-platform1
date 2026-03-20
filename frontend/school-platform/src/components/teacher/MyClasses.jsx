import { useAuth } from '../../context/AuthContext';
import { teachers, classes, students } from '../../data/mockData';
import { Users, Clock } from 'lucide-react';

const scheduleColors = ['#dbeafe', '#dcfce7', '#fef3c7', '#ede9fe'];
const textColors     = ['#1e40af', '#166534', '#92400e', '#4c1d95'];

export default function MyClasses() {
  const { currentUser } = useAuth();

  // 1. Email-ээр багшийг олно (Fallback: teachers[0])
  const teacher = teachers.find(t => t.email === currentUser?.email) || teachers[0];

  // 2. Тухайн багшийн заадаг ангиудыг шүүнэ
  const myClasses = classes.filter(c => teacher?.classes?.includes(c.name));

  return (
    <div className="animate-slide-in">
      <h2 className="text-base font-bold mb-5" style={{ color: '#0f172a' }}>Миний ангиуд</h2>

      {myClasses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm text-center py-12">
          <p style={{ color: '#94a3b8' }}>Одоогоор анги байхгүй байна</p>
        </div>
      ) : (
        <div className="space-y-6">
          {myClasses.map((cls, idx) => {
            const clsStudents = students.filter(s => s.class === cls.name);
            const avgGpa = clsStudents.length
              ? (clsStudents.reduce((a, s) => a + s.gpa, 0) / clsStudents.length).toFixed(1)
              : '-';
            
            const bg   = scheduleColors[idx % scheduleColors.length];
            const text = textColors[idx % textColors.length];

            return (
              <div key={cls.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                {/* Class header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg"
                       style={{ background: bg, color: text }}>
                    {cls.name}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold" style={{ color: '#0f172a' }}>{cls.name} анги</h3>
                    <p className="text-xs" style={{ color: '#64748b' }}>Өрөө {cls.room} · {cls.year}</p>
                  </div>
                  <div className="flex gap-4 text-center">
                    <div>
                      <p className="text-lg font-bold" style={{ color: text }}>{clsStudents.length}</p>
                      <p className="text-xs" style={{ color: '#94a3b8' }}>Сурагч</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold" style={{ color: '#16a34a' }}>{avgGpa}</p>
                      <p className="text-xs" style={{ color: '#94a3b8' }}>Дундаж</p>
                    </div>
                  </div>
                </div>

                {/* Subjects - mockData-д subjects байхгүй бол empty array авна */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(cls.subjects || [teacher.subject]).map(s => (
                    <span key={s} className="px-3 py-1 rounded-lg text-xs font-bold" 
                          style={{ background: bg, color: text }}>
                      {s}
                    </span>
                  ))}
                </div>

                {/* Student list */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: '#94a3b8' }}>
                    Сурагчдын жагсаалт
                  </p>
                  <div className="space-y-1.5">
                    {clsStudents.length === 0 ? (
                      <p className="text-sm" style={{ color: '#94a3b8' }}>Сурагч бүртгэгдээгүй байна</p>
                    ) : (
                      clsStudents.map((stu, i) => (
                        <div key={stu.id} className="flex items-center gap-3 p-2.5 rounded-xl transition-colors hover:bg-slate-50"
                             style={{ background: '#f8fafc', border: '1px solid #f1f5f9' }}>
                          <span className="text-xs font-mono w-5 text-center" style={{ color: '#94a3b8' }}>
                            {i + 1}
                          </span>
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                               style={{ background: text }}>
                            {stu.name.charAt(0)}
                          </div>
                          <span className="flex-1 text-sm font-medium" style={{ color: '#0f172a' }}>{stu.name}</span>
                          <span className="text-xs font-mono" style={{ color: '#94a3b8' }}>{stu.studentId}</span>
                          
                          {/* Attendance bar */}
                          <div className="flex items-center gap-1.5">
                            <div className="w-12 h-1.5 rounded-full" style={{ background: '#e2e8f0' }}>
                              <div className="h-full rounded-full" style={{
                                width: `${stu.attendance || 0}%`,
                                background: (stu.attendance || 0) >= 90 ? '#16a34a' : '#dc2626'
                              }} />
                            </div>
                            <span className="text-[10px] font-bold w-7" style={{ color: '#64748b' }}>
                              {stu.attendance || 0}%
                            </span>
                          </div>
                          
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-black" 
                                style={{ background: bg, color: text }}>
                            {stu.gpa}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}