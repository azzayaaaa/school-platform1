import { useState, useEffect } from 'react';
import { homeworkData as initial, teachers } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { Plus, Trash2, Check, Clock, AlertCircle, ClipboardList } from 'lucide-react';

const PRIORITY_STYLE = {
  high:   { bg: '#fee2e2', text: '#dc2626', label: 'Яаралтай' },
  medium: { bg: '#fef3c7', text: '#d97706', label: 'Дунд' },
  low:    { bg: '#dcfce7', text: '#16a34a', label: 'Энгийн' },
};

export default function TeacherHomework() {
  const { currentUser } = useAuth();
  const teacher = teachers.find(t => t.email === currentUser?.email) || teachers[0];
  
  const [homeworks, setHomeworks] = useState(() => {
    const saved = localStorage.getItem('homeworks');
    return saved ? JSON.parse(saved) : initial;
  });

  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    subject: teacher?.subject || '', 
    title: '', 
    description: '', 
    dueDate: '', 
    priority: 'medium'
  });

  useEffect(() => {
    localStorage.setItem('homeworks', JSON.stringify(homeworks));
  }, [homeworks]);

  const myHW = homeworks.filter(h => h.teacher === teacher?.name);

  const addHW = () => {
    if (!form.title || !form.dueDate) return;
    
    const newEntry = {
      id: `hw_${Date.now()}`,
      teacher: teacher?.name,
      status: 'pending',
      ...form,
    };

    // 1. Даалгавраа хадгалах
    setHomeworks(prev => [newEntry, ...prev]);

    // 2. Сурагчдад зориулсан мэдэгдэл үүсгэх
    const newNotif = {
      id: `notif_${Date.now()}`,
      type: 'new_homework',
      title: 'Шинэ даалгавар ирлээ',
      message: `${teacher?.name} багш "${form.title}" даалгавар нэмлээ.`,
      time: new Date().toISOString(),
      isRead: false,
      target: 'student' // Сурагчид харна
    };

    const existingNotifs = JSON.parse(localStorage.getItem('notifications') || '[]');
    localStorage.setItem('notifications', JSON.stringify([newNotif, ...existingNotifs]));

    setForm({ subject: teacher?.subject || '', title: '', description: '', dueDate: '', priority: 'medium' });
    setShowAdd(false);
  };

  const deleteHW = (id) => {
    if (window.confirm('Устгахдаа итгэлтэй байна уу?')) {
      setHomeworks(prev => prev.filter(h => h.id !== id));
    }
  };

  return (
    <div className="animate-slide-in pb-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-black text-slate-800">Гэрийн даалгавар</h2>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Нийт {myHW.length} даалгавар · {myHW.filter(h => h.status === 'pending').length} хүлээгдэж буй
          </p>
        </div>
        <button 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-100 border-none cursor-pointer" 
          onClick={() => setShowAdd(true)}
        >
          <Plus size={16} strokeWidth={3} /> Даалгавар нэмэх
        </button>
      </div>

      {showAdd && (
        <div className="bg-blue-50/50 p-5 rounded-2xl border-2 border-dashed border-blue-200 mb-6 animate-in fade-in slide-in-from-top-4">
          <h4 className="text-sm font-black text-blue-800 mb-4 flex items-center gap-2">
            <Plus size={16} /> Шинэ даалгавар үүсгэх
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-1">Хичээл</label>
              <input
                className="w-full bg-white border-none rounded-xl py-2.5 px-4 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Хичээлийн нэр"
                value={form.subject}
                onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-1">Гарчиг</label>
              <input
                className="w-full bg-white border-none rounded-xl py-2.5 px-4 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Даалгаврын нэр"
                value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-1">Дуусах хугацаа</label>
              <input
                className="w-full bg-white border-none rounded-xl py-2.5 px-4 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                type="date"
                value={form.dueDate}
                onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-1">Чухал түвшин</label>
              <select
                className="w-full bg-white border-none rounded-xl py-2.5 px-4 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                value={form.priority}
                onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}
              >
                <option value="high">Яаралтай</option>
                <option value="medium">Дунд</option>
                <option value="low">Энгийн</option>
              </select>
            </div>
            <div className="sm:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-1">Дэлгэрэнгүй тайлбар</label>
              <textarea
                className="w-full bg-white border-none rounded-xl py-3 px-4 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Сурагчдад өгөх зааварчилгаа..."
                rows={3}
                value={form.description}
                onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-xl text-xs font-black border-none cursor-pointer" onClick={addHW}>Хадгалах</button>
            <button className="bg-white text-slate-500 px-6 py-2 rounded-xl text-xs font-black border-none cursor-pointer" onClick={() => setShowAdd(false)}>Цуцлах</button>
          </div>
        </div>
      )}

      {myHW.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm text-center py-20">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardList size={32} className="text-slate-200" />
          </div>
          <p className="text-sm font-bold text-slate-400">Одоогоор гэрийн даалгавар байхгүй байна</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myHW.map(hw => {
            const ps = PRIORITY_STYLE[hw.priority] || PRIORITY_STYLE.medium;
            return (
              <div
                key={hw.id}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative group transition-all hover:shadow-md"
                style={{ borderLeft: `6px solid #2563eb` }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-tighter" style={{ background: '#eff6ff', color: '#2563eb' }}>{hw.subject}</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-tighter" style={{ background: ps.bg, color: ps.text }}>{ps.label}</span>
                  </div>
                  <button
                    onClick={() => deleteHW(hw.id)}
                    className="p-2 rounded-lg bg-red-50 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity border-none cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <h4 className="font-black text-sm text-slate-800 mb-1">{hw.title}</h4>
                <p className="text-[11px] font-medium text-slate-500 mb-4 line-clamp-2">{hw.description}</p>
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-50">
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-slate-300" />
                    <span className="text-[11px] font-bold text-slate-500">Дуусах: {hw.dueDate}</span>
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