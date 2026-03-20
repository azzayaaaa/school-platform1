import { useAuth } from '../../context/AuthContext';
import { gradesData, students, getSubjectColor } from '../../data/mockData';
import GradeBarChart from '../common/GradeBarChart';

const Q_LABELS = { q1: '1-р улирал', q2: '2-р улирал', q3: '3-р улирал', q4: '4-р улирал' };

export default function StudentGrades() {
  const { currentUser } = useAuth();
  
  const student = students.find(s => s.email === currentUser?.email) || students[0];
  const myGrades = gradesData[student?.id];

  if (!myGrades) {
    return (
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm text-center py-20 animate-slide-in">
        <p className="text-slate-400 font-bold">Дүн бүртгэгдээгүй байна</p>
      </div>
    );
  }

  const overallAvg = (
    myGrades.subjects.reduce((a, s) => a + s.avg, 0) / myGrades.subjects.length
  ).toFixed(1);

  const letterGrade = (avg) => {
    if (avg >= 90) return { letter: 'A', label: 'Шилдэг',     color: '#166534', bg: '#dcfce7' };
    if (avg >= 80) return { letter: 'B', label: 'Сайн',       color: '#1e40af', bg: '#dbeafe' };
    if (avg >= 70) return { letter: 'C', label: 'Дунд',       color: '#92400e', bg: '#fef3c7' };
    if (avg >= 60) return { letter: 'D', label: 'Хангалттай', color: '#9a3412', bg: '#ffedd5' };
    return                 { letter: 'F', label: 'Хангалтгүй', color: '#dc2626', bg: '#fee2e2' };
  };

  const overall = letterGrade(parseFloat(overallAvg));

  return (
    <div className="animate-slide-in pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 text-center flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-10 -mt-10" />
          <div className="text-7xl font-black mb-2 tracking-tighter" style={{ color: overall.color }}>
            {overall.letter}
          </div>
          <div className="px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4" style={{ background: overall.bg, color: overall.color }}>
            {overall.label}
          </div>
          <div className="text-3xl font-black text-slate-800">{overallAvg}</div>
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Нийт дундаж</div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <GradeBarChart data={myGrades.subjects} title="Хичээлүүдийн ахиц" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-50">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Улирлын дэлгэрэнгүй дүн</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-[11px] font-black text-slate-400 uppercase">Хичээл</th>
                {['1-р', '2-р', '3-р', '4-р'].map(q => (
                  <th key={q} className="px-4 py-4 text-[11px] font-black text-slate-400 uppercase text-center">{q} улирал</th>
                ))}
                <th className="px-4 py-4 text-[11px] font-black text-slate-400 uppercase text-center">Дундаж</th>
                <th className="px-8 py-4 text-[11px] font-black text-slate-400 uppercase text-center">Үнэлгээ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {myGrades.subjects.map(sub => {
                const colors = getSubjectColor(sub.name);
                const lg = letterGrade(sub.avg);
                const scoreStyle = (val) => {
                  if (val >= 90) return { bg: '#dcfce7', text: '#166534' };
                  if (val >= 75) return { bg: '#dbeafe', text: '#1e40af' };
                  if (val >= 60) return { bg: '#fef3c7', text: '#92400e' };
                  return { bg: '#fee2e2', text: '#dc2626' };
                };

                return (
                  <tr key={sub.name} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full" style={{ background: colors.dot }} />
                        <span className="text-xs font-black text-slate-700">{sub.name}</span>
                      </div>
                    </td>
                    {['q1','q2','q3','q4'].map(q => {
                      const ss = scoreStyle(sub[q]);
                      return (
                        <td key={q} className="px-4 py-5 text-center">
                          <span className="inline-block px-3 py-1 rounded-lg text-[11px] font-black" style={{ background: ss.bg, color: ss.text }}>
                            {sub[q]}
                          </span>
                        </td>
                      );
                    })}
                    <td className="px-4 py-5 text-center">
                      <span className="text-xs font-black text-slate-800">{sub.avg}</span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="inline-block w-8 h-8 leading-8 rounded-xl text-xs font-black" style={{ background: lg.bg, color: lg.color }}>
                        {lg.letter}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}