import { useState } from 'react'; // useState нэмэх
import { Users, GraduationCap, BookOpen, TrendingUp, Shield, AlertCircle, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import StatCard from '../common/StatCard';
import { students, teachers, classes } from '../../data/mockData';

const activities = [
  { text: 'Батмөнх Дорж математикийн дүнгээ шинэчлүүлсэн', time: '5 мин өмнө', type: 'grade' },
  { text: 'Нарантуяа Болд 10А ангийн хуваарь оруулсан', time: '12 мин өмнө', type: 'schedule' },
  { text: 'Шинэ сурагч бүртгэгдсэн: Оюунчимэг Баяр', time: '1 цаг өмнө', type: 'student' },
  { text: 'Ганбаатар Очир гэрийн даалгавар оруулсан', time: '2 цаг өмнө', type: 'homework' },
  { text: '11А ангийн шалгалтын дүн бүртгэгдсэн', time: '3 цаг өмнө', type: 'grade' },
];

const typeColor = { 
  grade: { bg: '#eff6ff', dot: '#2563eb' }, 
  schedule: { bg: '#f0fdf4', dot: '#16a34a' }, 
  student: { bg: '#fff7ed', dot: '#ea580c' }, 
  homework: { bg: '#faf5ff', dot: '#9333ea' } 
};

export default function AdminDashboard() {
  const [selectedClass, setSelectedClass] = useState(null); // Сонгосон ангийг хадгалах
  const avgGpa = (students.reduce((a, s) => a + s.gpa, 0) / students.length).toFixed(1);

  return (
    <div className="animate-slide-in pb-10">
      {/* Critical Alert */}
      <div className="flex items-center justify-between p-4 rounded-2xl mb-8 bg-red-50 border border-red-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
            <AlertCircle size={20} className="text-red-600" />
          </div>
          <div>
            <p className="text-sm font-black text-red-900 uppercase tracking-tight">Анхааруулга</p>
            <p className="text-xs font-bold text-red-600">3 сурагчийн ирц 80%-иас доош байна.</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-red-700 transition-all border-none cursor-pointer">
          Шалгах
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Нийт сурагч" value={students.length} subtitle="Идэвхтэй" icon={GraduationCap} color="#2563eb" trend="up" trendValue="+3" />
        <StatCard title="Нийт багш" value={teachers.length} subtitle="Ажилтан" icon={Users} color="#dc2626" trend="up" trendValue="+1" />
        <StatCard title="Нийт анги" value={classes.length} subtitle="Бүлэг" icon={BookOpen} color="#16a34a" />
        <StatCard title="Дундаж GPA" value={avgGpa} subtitle="Сургуулийн" icon={TrendingUp} color="#ea580c" trend="up" trendValue="+1.2%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Classes Table View */}
        <div className="lg:col-span-2 bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800">Ангийн нэгдсэн жагсаалт</h3>
            <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border-none cursor-pointer">Бүгдийг харах</button>
          </div>
          <div className="space-y-4">
            {classes.map(cls => (
              <div 
                key={cls.id} 
                onClick={() => setSelectedClass(cls)} // Анги дээр дарахад сонгох
                className="group flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 border border-transparent hover:border-slate-200 hover:bg-white transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg bg-white shadow-sm text-blue-600 border border-slate-100">
                    {cls.name}
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-800">{cls.name} анги</p>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">
                      {cls.teacherName} • Өрөө {cls.room}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-black text-slate-800">{cls.studentCount}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Сурагч</p>
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800 mb-8 pb-4 border-b border-slate-50">Сүүлийн үйлдлүүд</h3>
          <div className="space-y-6 relative">
            <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-100" />
            {activities.map((a, i) => (
              <div key={i} className="relative flex gap-4 pl-6">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm transition-transform hover:scale-125"
                     style={{ background: typeColor[a.type].dot }} />
                <div className="flex-1">
                  <p className="text-xs font-bold leading-relaxed text-slate-700">{a.text}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase mt-1 tracking-widest">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Permissions Section */}
      <div className="mt-8 bg-slate-900 rounded-[32px] p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-2xl bg-red-500/10 flex items-center justify-center">
            <Shield size={20} className="text-red-500" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Системийн админ эрх</h3>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">Таны хандах боломжтой модулиуд</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'Хэрэглэгчийн удирдлага', 'Дүнгийн бүртгэл', 'Анги зохион байгуулалт',
            'Багшийн томилгоо', 'Мэдэгдэл илгээх', 'Тайлан шинжилгээ',
            'Нууц үг сэргээх', 'Систем тохиргоо'
          ].map(perm => (
            <div key={perm} className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-default">
              <CheckCircle2 size={16} className="text-green-500" />
              <span className="text-[11px] font-black text-slate-300 uppercase tracking-tight">{perm}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Class Detail Modal */}
      {selectedClass && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-lg font-black text-slate-800">{selectedClass.name} анги</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Багш: {selectedClass.teacherName}</p>
              </div>
              <button 
                onClick={() => setSelectedClass(null)}
                className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-800 transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 max-h-[400px] overflow-y-auto no-scrollbar">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Сурагчдын жагсаалт</p>
              <div className="space-y-3">
                {students.filter(s => s.class === selectedClass.name).map(student => (
                  <div key={student.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-transparent">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">
                        {student.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-slate-700">{student.name}</span>
                    </div>
                    <span className="text-[10px] font-black px-2 py-1 rounded-md bg-white border border-slate-100 text-blue-600">GPA: {student.gpa}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}