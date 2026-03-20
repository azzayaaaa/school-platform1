import { scheduleData, getSubjectColor } from '../../data/mockData';
import { Clock, MapPin, User, CalendarDays } from 'lucide-react';

const TODAY_INDEX = new Date().getDay(); // 0=Sun, 1=Mon...
const DAY_MAP = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 };
const todayIdx = DAY_MAP[TODAY_INDEX] ?? -1;

export default function StudentSchedule() {
  return (
    <div className="animate-slide-in pb-10">
      {/* Mobile: Stacked Days */}
      <div className="block lg:hidden space-y-6">
        {scheduleData.map((day, di) => (
          <div key={day.day} className={`bg-white rounded-[24px] border shadow-sm overflow-hidden ${di === todayIdx ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-100'}`}>
            <div className={`px-5 py-3 flex items-center justify-between ${di === todayIdx ? 'bg-blue-600' : 'bg-slate-50'}`}>
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className={di === todayIdx ? 'text-white' : 'text-slate-400'} />
                <span className={`text-xs font-black uppercase tracking-widest ${di === todayIdx ? 'text-white' : 'text-slate-600'}`}>
                  {day.day} / {day.dayEn}
                </span>
              </div>
              {di === todayIdx && (
                <span className="px-2 py-0.5 bg-white/20 rounded text-[10px] font-black text-white uppercase tracking-tighter">Өнөөдөр</span>
              )}
            </div>
            
            <div className="p-4 space-y-3">
              {day.lessons.map((lesson, li) => {
                const colors = getSubjectColor(lesson.subject);
                return (
                  <div key={li} className="flex items-center gap-4 p-4 rounded-2xl transition-all" style={{ background: `${colors.dot}08`, border: `1px solid ${colors.dot}15` }}>
                    <div className="w-1.5 h-10 rounded-full flex-shrink-0" style={{ background: colors.dot }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-black text-slate-800 truncate">{lesson.subject}</p>
                      <div className="flex flex-wrap gap-3 mt-1 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                        <span className="flex items-center gap-1"><Clock size={12} /> {lesson.time}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} /> {lesson.room}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">Багш</p>
                      <p className="text-xs font-black text-slate-700">{lesson.teacher.split(' ')[0]}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: Modern Grid Timetable */}
      <div className="hidden lg:block bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div style={{ display: 'grid', gridTemplateColumns: '100px repeat(5, 1fr)' }}>
          {/* Header row */}
          <div className="bg-slate-50/50 p-4 border-b border-slate-100 flex items-center justify-center">
            <Clock size={18} className="text-slate-300" />
          </div>
          {scheduleData.map((day, di) => (
            <div key={day.day} className={`p-6 text-center border-b border-l border-slate-100 transition-all ${di === todayIdx ? 'bg-blue-600' : 'bg-slate-50/50'}`}>
              <p className={`text-xs font-black uppercase tracking-[0.2em] ${di === todayIdx ? 'text-white' : 'text-slate-800'}`}>{day.day}</p>
              <p className={`text-[10px] font-bold mt-1 uppercase ${di === todayIdx ? 'text-blue-200' : 'text-slate-400'}`}>{day.dayEn}</p>
            </div>
          ))}

          {/* Time slots */}
          {Array.from({ length: 5 }).map((_, lessonIdx) => (
            <React.Fragment key={lessonIdx}>
              <div className="p-4 border-b border-slate-50 flex items-center justify-center bg-slate-50/20">
                <span className="text-[11px] font-black text-slate-400 font-mono italic">
                  {scheduleData[0]?.lessons[lessonIdx]?.time?.split('–')[0] || '00:00'}
                </span>
              </div>

              {scheduleData.map((day, di) => {
                const lesson = day.lessons[lessonIdx];
                const colors = lesson ? getSubjectColor(lesson.subject) : null;
                return (
                  <div key={`${day.day}-${lessonIdx}`} className={`p-3 border-b border-l border-slate-50 transition-all ${di === todayIdx ? 'bg-blue-50/30' : 'hover:bg-slate-50/50'}`}>
                    {lesson ? (
                      <div className="p-4 rounded-2xl h-full flex flex-col justify-between group transition-transform hover:-translate-y-1" style={{ background: `${colors.dot}10`, border: `1px solid ${colors.dot}20` }}>
                        <div>
                          <p className="text-[11px] font-black text-slate-800 leading-tight mb-3 line-clamp-2 uppercase tracking-tighter" style={{ color: colors.text }}>
                            {lesson.subject}
                          </p>
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-[10px] font-bold" style={{ color: colors.text, opacity: 0.7 }}>
                              <MapPin size={10} /> {lesson.room}
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-bold" style={{ color: colors.text, opacity: 0.7 }}>
                              <User size={10} /> {lesson.teacher.split(' ')[0]}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center opacity-10">
                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                      </div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}