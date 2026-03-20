import { useState, useEffect } from 'react';
import { homeworkData as initial, getSubjectColor } from '../../data/mockData';
import { Clock, CheckCircle, Circle, AlertCircle, ClipboardCheck } from 'lucide-react';

const PRIORITY_LABEL = { high: 'Яаралтай', medium: 'Дунд', low: 'Энгийн' };
const PRIORITY_STYLE = {
  high:   { bg: '#fee2e2', text: '#dc2626' },
  medium: { bg: '#fef3c7', text: '#d97706' },
  low:    { bg: '#dcfce7', text: '#16a34a' },
};

export default function StudentHomework() {
  const [homeworks, setHomeworks] = useState(() => {
    const saved = localStorage.getItem('homeworks');
    return saved ? JSON.parse(saved) : initial;
  });
  
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('homeworks', JSON.stringify(homeworks));
  }, [homeworks]);

  const toggle = (id) => {
    setHomeworks(prev =>
      prev.map(h => {
        if (h.id === id) {
          const newStatus = h.status === 'done' ? 'pending' : 'done';

          // Сурагч даалгавраа DONE болгох үед багшид мэдэгдэл илгээх
          if (newStatus === 'done') {
            const newNotif = {
              id: `notif_${Date.now()}`,
              type: 'homework_done',
              title: 'Даалгавар дууссан',
              message: `Сурагч Азаа "${h.title}" даалгаврыг хийж дуусгалаа.`,
              time: new Date().toISOString(),
              isRead: false,
              target: 'teacher' // Зөвхөн багш харна
            };

            const existingNotifs = JSON.parse(localStorage.getItem('notifications') || '[]');
            localStorage.setItem('notifications', JSON.stringify([newNotif, ...existingNotifs]));
          }

          return { ...h, status: newStatus };
        }
        return h;
      })
    );
  };

  const filtered = filter === 'all' ? homeworks : homeworks.filter(h => h.status === filter);

  const today = new Date();
  today.setHours(0,0,0,0);
  
  const pending = homeworks.filter(h => h.status === 'pending');
  const done    = homeworks.filter(h => h.status === 'done');
  const overdue = pending.filter(h => new Date(h.dueDate) < today);

  const TABS = [
    { key: 'all',     label: `Бүгд (${homeworks.length})` },
    { key: 'pending', label: `Хүлээгдэж буй (${pending.length})` },
    { key: 'done',    label: `Дууссан (${done.length})` },
  ];

  const progress = homeworks.length ? Math.round((done.length / homeworks.length) * 100) : 0;

  return (
    <div className="animate-slide-in pb-10">
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Нийт', value: homeworks.length, color: '#2563eb', bg: '#eff6ff' },
          { label: 'Дутуу', value: pending.length, color: '#d97706', bg: '#fffbeb' },
          { label: 'Хэтэрсэн', value: overdue.length, color: '#dc2626', bg: '#fef2f2' },
        ].map(s => (
          <div key={s.label} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
            <p className="text-xl font-black mb-1" style={{ color: s.color }}>{s.value}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ClipboardCheck size={16} className="text-green-600" />
            <p className="text-xs font-black text-slate-800 uppercase tracking-tight">Биелэлт</p>
          </div>
          <p className="text-xs font-black text-green-600">{progress}%</p>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out bg-green-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        {overdue.length > 0 && (
          <div className="flex items-center gap-2 mt-4 p-3 bg-red-50 rounded-xl border border-red-100">
            <AlertCircle size={14} className="text-red-500" />
            <span className="text-[11px] font-black text-red-600 uppercase tracking-tight">
              {overdue.length} даалгаврын хугацаа хэтэрсэн байна!
            </span>
          </div>
        )}
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar py-1">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-5 py-2 rounded-xl text-xs font-black transition-all border-none cursor-pointer whitespace-nowrap
              ${filter === tab.key ? 'bg-slate-800 text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-100'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(hw => {
          const subColors = getSubjectColor(hw.subject);
          const ps = PRIORITY_STYLE[hw.priority] || PRIORITY_STYLE.medium;
          const isDone = hw.status === 'done';
          const isOverdue = !isDone && new Date(hw.dueDate) < today;

          return (
            <div
              key={hw.id}
              className={`bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all
                ${isDone ? 'opacity-60 grayscale-[0.5]' : 'hover:shadow-md hover:border-blue-100'}`}
              style={{ borderLeft: `6px solid ${isDone ? '#10b981' : isOverdue ? '#ef4444' : subColors.dot}` }}
            >
              <button
                onClick={() => toggle(hw.id)}
                className="mt-1 flex-shrink-0 border-none bg-transparent cursor-pointer p-0"
              >
                {isDone
                  ? <CheckCircle size={24} className="text-green-500 fill-green-50" />
                  : <Circle size={24} className="text-slate-200" />}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-tighter" 
                        style={{ background: subColors.bg, color: subColors.text }}>
                    {hw.subject}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-tighter" 
                        style={{ background: ps.bg, color: ps.text }}>
                    {PRIORITY_LABEL[hw.priority]}
                  </span>
                </div>

                <h4 className={`text-sm font-black text-slate-800 mb-1 ${isDone ? 'line-through' : ''}`}>
                  {hw.title}
                </h4>
                <p className="text-[11px] font-medium text-slate-500 mb-4 line-clamp-2">{hw.description}</p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-50">
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} className={isOverdue ? 'text-red-500' : 'text-slate-300'} />
                    <span className={`text-[11px] font-bold ${isOverdue ? 'text-red-600' : 'text-slate-400'}`}>
                      Дуусах: {hw.dueDate}
                    </span>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Багш: {hw.teacher}</span>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm text-center py-16">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-500" />
            </div>
            <p className="text-sm font-black text-slate-800 uppercase">Бүх даалгавар дууссан!</p>
          </div>
        )}
      </div>
    </div>
  );
}