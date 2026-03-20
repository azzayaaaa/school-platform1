import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { teachers, students, gradesData as initialGradesData } from '../../data/mockData';
import { Pencil, Check, X, Search } from 'lucide-react';

export default function GradeEditor() {
  const { currentUser } = useAuth();
  
  const teacher = teachers.find(t => t.email === currentUser?.email) || teachers[0];
  const myStudents = students.filter(s => teacher?.classes?.includes(s.class));

  const [grades, setGrades] = useState(initialGradesData);
  const [selectedStudent, setSelectedStudent] = useState(myStudents[0]?.id || null);
  const [editingCell, setEditingCell] = useState(null); 
  const [editVal, setEditVal] = useState('');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState(false);

  const filtered = myStudents.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  const stuGrades = grades[selectedStudent];

  const startEdit = (subjectIdx, field, val) => {
    setEditingCell({ subjectIdx, field });
    setEditVal(String(val));
  };

  const saveCell = () => {
    if (!editingCell) return;
    const { subjectIdx, field } = editingCell;
    
    setGrades(prev => {
      const updated = { ...prev };
      const currentStudentGrades = updated[selectedStudent] || { subjects: [] };
      const subjects = [...currentStudentGrades.subjects];
      
      if (subjects[subjectIdx]) {
        subjects[subjectIdx] = { ...subjects[subjectIdx], [field]: Number(editVal) };
        const s = subjects[subjectIdx];
        const vals = [s.q1, s.q2, s.q3, s.q4].filter(v => v !== undefined && v !== null);
        subjects[subjectIdx].avg = parseFloat((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
      }
      
      updated[selectedStudent] = { ...currentStudentGrades, subjects };
      return updated;
    });
    
    setEditingCell(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const scoreColor = (val) => {
    if (val >= 90) return { bg: '#dcfce7', color: '#166534' };
    if (val >= 75) return { bg: '#dbeafe', color: '#1e40af' };
    if (val >= 60) return { bg: '#fef3c7', color: '#92400e' };
    return { bg: '#fee2e2', color: '#dc2626' };
  };

  return (
    <div className="animate-slide-in">
      <div className="flex flex-col lg:flex-row gap-5">
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-[10px] font-black uppercase tracking-wider mb-4 text-slate-400 px-1">
              Сурагч сонгох
            </h3>
            <div className="relative mb-3">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full bg-slate-50 border-none rounded-xl py-2 pl-9 text-xs focus:ring-2 focus:ring-blue-500"
                placeholder="Хайх..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="space-y-1 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
              {filtered.map(stu => (
                <button
                  key={stu.id}
                  onClick={() => setSelectedStudent(stu.id)}
                  className="w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-all border-none cursor-pointer"
                  style={{
                    background: selectedStudent === stu.id ? '#eff6ff' : 'transparent',
                  }}
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                       style={{ background: selectedStudent === stu.id ? '#2563eb' : '#cbd5e1' }}>
                    {stu.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate" style={{ color: selectedStudent === stu.id ? '#1e40af' : '#1e293b' }}>
                      {stu.name}
                    </p>
                    <p className="text-[10px] font-medium text-slate-400">{stu.class}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1">
          {saved && (
            <div className="mb-4 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-bounce"
                 style={{ background: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0' }}>
              <Check size={14} /> Дүн амжилттай хадгалагдлаа
            </div>
          )}
          
          {!stuGrades ? (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm text-center py-20">
              <p className="text-sm font-medium text-slate-400">Энэ сурагчийн дүн бүртгэгдээгүй байна</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-50">
                <h3 className="text-sm font-black text-slate-800">
                  {myStudents.find(s => s.id === selectedStudent)?.name} — Дүн засах
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">Хичээл</th>
                      <th className="px-4 py-4 text-[11px] font-black text-slate-400 uppercase text-center">1-р улирал</th>
                      <th className="px-4 py-4 text-[11px] font-black text-slate-400 uppercase text-center">2-р улирал</th>
                      <th className="px-4 py-4 text-[11px] font-black text-slate-400 uppercase text-center">3-р улирал</th>
                      <th className="px-4 py-4 text-[11px] font-black text-slate-400 uppercase text-center">4-р улирал</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase text-center">Дундаж</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {stuGrades.subjects.map((sub, si) => (
                      <tr key={sub.name} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 text-xs font-bold text-slate-700">{sub.name}</td>
                        {['q1','q2','q3','q4'].map(q => {
                          const isEditing = editingCell?.subjectIdx === si && editingCell?.field === q;
                          const colors = scoreColor(sub[q]);
                          return (
                            <td key={q} className="px-4 py-4 text-center">
                              {isEditing ? (
                                <div className="flex items-center justify-center gap-1">
                                  <input
                                    className="w-14 text-center py-1 text-xs font-bold rounded-lg border-2 border-blue-500 outline-none"
                                    type="number"
                                    min={0}
                                    max={100}
                                    value={editVal}
                                    onChange={e => setEditVal(e.target.value)}
                                    onKeyDown={e => { if (e.key === 'Enter') saveCell(); if (e.key === 'Escape') setEditingCell(null); }}
                                    autoFocus
                                  />
                                </div>
                              ) : (
                                <div className="inline-flex items-center gap-2 group cursor-pointer justify-center"
                                     onClick={() => startEdit(si, q, sub[q])}>
                                  <span className="px-3 py-1 rounded-lg text-[11px] font-black transition-transform group-hover:scale-110" 
                                        style={{ background: colors.bg, color: colors.color }}>
                                    {sub[q]}
                                  </span>
                                  <Pencil size={10} className="text-slate-300 opacity-0 group-hover:opacity-100" />
                                </div>
                              )}
                            </td>
                          );
                        })}
                        <td className="px-6 py-4 text-center">
                          <span className="px-3 py-1 rounded-lg text-[11px] font-black border-2" 
                                style={{ borderColor: scoreColor(sub.avg).bg, color: scoreColor(sub.avg).color }}>
                            {sub.avg}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}