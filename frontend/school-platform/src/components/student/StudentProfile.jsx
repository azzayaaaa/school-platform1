import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { students } from '../../data/mockData';
import { User, Mail, Phone, MapPin, Heart, Check, Edit2, X } from 'lucide-react';

export default function StudentProfile() {
  const { currentUser } = useAuth();
  
  // Хэрэглэгчийг email-ээр нь олж тогтоох
  const student = students.find(s => s.email === currentUser?.email) || students[0];

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    email:       student?.email || '',
    phone:       student?.phone || '',
    address:     student?.address || '',
    parentName:  student?.parentName || '',
    parentPhone: student?.parentPhone || '',
    hobbies:     student?.profile?.hobbies || '',
  });
  const [saved, setSaved] = useState(false);

  if (!student) return null;

  const handleSave = () => {
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const renderField = (label, icon, key, type = 'text') => {
    const Icon = icon;
    return (
      <div key={label} className="group">
        <label className="text-[10px] font-black uppercase tracking-widest mb-2 flex items-center gap-2 text-slate-400">
          <Icon size={12} className="text-blue-500" /> {label}
        </label>
        {isEditing ? (
          <input
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm font-bold text-slate-700 bg-slate-50/50"
            type={type}
            value={form[key]}
            onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
          />
        ) : (
          <p className="text-sm font-black py-3 px-4 rounded-xl bg-slate-50 text-slate-700 border border-transparent group-hover:border-slate-100 transition-all">
            {form[key] || '—'}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="animate-slide-in max-w-4xl pb-10">
      {/* Success Notification */}
      {saved && (
        <div className="fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl flex items-center gap-3 text-sm font-black shadow-2xl animate-bounce bg-green-500 text-white">
          <Check size={18} strokeWidth={3} /> Мэдээлэл шинэчлэгдлээ
        </div>
      )}

      {/* Header Card */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50" />
        
        <div className="relative flex flex-col md:flex-row gap-8 items-start md:items-center">
          <div className="w-24 h-24 rounded-[32px] flex items-center justify-center text-4xl font-black text-white flex-shrink-0 shadow-xl shadow-blue-500/20"
               style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>
            {student.name.charAt(0)}
          </div>
          
          <div className="flex-1">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-1">{student.name}</h2>
            <p className="text-xs font-bold text-slate-400 tracking-wide uppercase">
              {student.class} · {student.studentId}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-600 border border-blue-100">
                GPA: {student.gpa}
              </span>
              <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-green-50 text-green-600 border border-green-100">
                Ирц: {student.attendance}%
              </span>
            </div>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            {isEditing ? (
              <>
                <button onClick={handleSave} className="flex-1 md:flex-none px-6 py-3 rounded-2xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all border-none cursor-pointer">
                  Хадгалах
                </button>
                <button onClick={() => setIsEditing(false)} className="px-3 py-3 rounded-2xl bg-slate-100 text-slate-400 hover:bg-slate-200 transition-all border-none cursor-pointer">
                  <X size={18} />
                </button>
              </>
            ) : (
              <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-800 text-white font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all border-none cursor-pointer">
                <Edit2 size={14} /> Засах
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Forms */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800 pb-4 border-b border-slate-50">Хувийн мэдээлэл</h3>
            {renderField('Имэйл хаяг', Mail, 'email', 'email')}
            {renderField('Утасны дугаар', Phone, 'phone', 'tel')}
            {renderField('Гэрийн хаяг', MapPin, 'address')}
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800 pb-4 border-b border-slate-50">Гэр бүлийн мэдээлэл</h3>
            {renderField('Эцэг/эхийн нэр', User, 'parentName')}
            {renderField('Холбоо барих утас', Phone, 'parentPhone', 'tel')}
            {renderField('Сонирхол / Хобби', Heart, 'hobbies')}
          </div>
        </div>

        {/* Status Columns */}
        <div className="space-y-8">
          {/* Academic Info */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800 pb-6 border-b border-slate-50 mb-4">Сурлагын үзүүлэлт</h3>
            <div className="space-y-1">
              {[
                { label: 'Сурагчийн дугаар', value: student.studentId },
                { label: 'Анги / Бүлэг', value: student.class },
                { label: 'Нас', value: student.age + ' нас' },
                { label: 'Элссэн огноо', value: student.enrolledDate },
                { label: 'Цусны бүлэг', value: student.profile?.bloodType || 'A+' },
                { label: 'Өндөр / Жин', value: `${student.profile?.height || 175}см / ${student.profile?.weight || 65}кг` },
              ].map(item => (
                <div key={item.label} className="flex justify-between py-3 border-b border-slate-50 last:border-0">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">{item.label}</span>
                  <span className="text-xs font-black text-slate-700">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance Visualization */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm text-center">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800 pb-6 border-b border-slate-50 mb-8 text-left">Ирцийн бүртгэл</h3>
            <div className="relative inline-flex items-center justify-center">
              <svg width={160} height={160} viewBox="0 0 160 160" className="transform -rotate-90">
                <circle cx={80} cy={80} r={70} fill="none" stroke="#f1f5f9" strokeWidth={16} />
                <circle
                  cx={80} cy={80} r={70}
                  fill="none"
                  stroke={student.attendance >= 90 ? '#10b981' : '#f59e0b'}
                  strokeWidth={16}
                  strokeDasharray={`${2 * Math.PI * 70 * student.attendance / 100} ${2 * Math.PI * 70}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-90">
                <span className="text-3xl font-black text-slate-800 leading-none">{student.attendance}%</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Нийт</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-lg font-black text-green-600">{Math.round(180 * student.attendance / 100)}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Ирсэн</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-lg font-black text-red-500">{180 - Math.round(180 * student.attendance / 100)}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Тасалсан</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}