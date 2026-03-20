import { useState } from 'react';
import { classes as initialClasses, teachers } from '../../data/mockData';
import { Plus, Pencil, Trash2, X, Check, BookOpen, DoorOpen, Users, GraduationCap, AlertCircle } from 'lucide-react';

export default function ClassManager() {
  const [data, setData] = useState(initialClasses || []); // Fallback to empty array
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editFields, setEditFields] = useState({});
  const [newCls, setNewCls] = useState({ name: '', teacherId: '', room: '', year: '2025-2026' });

  // Дата байхгүй үед дэлгэц цагаан болгохгүй тулд шалгах
  if (!data || !Array.isArray(data)) {
    return (
      <div className="flex flex-col items-center justify-center p-20 bg-white rounded-[32px] border-2 border-dashed border-slate-100">
        <AlertCircle size={40} className="text-slate-300 mb-4" />
        <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Ангийн мэдээлэл олдсонгүй</p>
      </div>
    );
  }

  const startEdit = (cls) => { 
    setEditId(cls.id); 
    setEditFields({ ...cls }); 
  };
  
  const saveEdit = () => {
    const teacher = teachers.find(t => t.id === editFields.teacherId);
    setData(prev => prev.map(c => c.id === editId ? { 
      ...c, 
      ...editFields, 
      teacherName: teacher?.name || editFields.teacherName 
    } : c));
    setEditId(null);
  };

  const deleteCls = (id) => { 
    if (window.confirm('Энэ ангийг устгахдаа итгэлтэй байна уу?')) {
      setData(prev => prev.filter(c => c.id !== id));
    }
  };

  const addCls = () => {
    if (!newCls.name || !newCls.teacherId) return;
    const teacher = teachers.find(t => t.id === newCls.teacherId);
    setData(prev => [...prev, {
      id: `cls_${Date.now()}`, 
      studentCount: 0,
      subjects: [], 
      teacherName: teacher?.name || '',
      ...newCls
    }]);
    setNewCls({ name: '', teacherId: '', room: '', year: '2025-2026' });
    setShowAdd(false);
  };

  return (
    <div className="animate-slide-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight">Ангийн удирдлага</h2>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Нийт {data.length} анги бүртгэлтэй байна</p>
        </div>
        <button 
          className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-[18px] font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 border-none cursor-pointer"
          onClick={() => setShowAdd(true)}
        >
          <Plus size={16} strokeWidth={3} /> Анги нэмэх
        </button>
      </div>

      {showAdd && (
        <div className="bg-blue-50/50 border-2 border-dashed border-blue-200 rounded-[32px] p-8 mb-8 animate-in fade-in zoom-in duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <Plus size={20} />
            </div>
            <h4 className="text-sm font-black text-blue-900 uppercase tracking-widest">Шинэ анги бүртгэх</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-2">Ангийн нэр</label>
              <input className="w-full px-4 py-3 rounded-2xl border border-blue-100 focus:border-blue-500 outline-none font-bold text-sm" placeholder="12А" value={newCls.name} onChange={e => setNewCls(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-2">Багш</label>
              <select className="w-full px-4 py-3 rounded-2xl border border-blue-100 focus:border-blue-500 outline-none font-bold text-sm bg-white" value={newCls.teacherId} onChange={e => setNewCls(p => ({ ...p, teacherId: e.target.value }))}>
                <option value="">Сонгох</option>
                {teachers?.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-2">Өрөө</label>
              <input className="w-full px-4 py-3 rounded-2xl border border-blue-100 focus:border-blue-500 outline-none font-bold text-sm" placeholder="302" value={newCls.room} onChange={e => setNewCls(p => ({ ...p, room: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-400 uppercase ml-2">Жил</label>
              <input className="w-full px-4 py-3 rounded-2xl border border-blue-100 focus:border-blue-500 outline-none font-bold text-sm" value={newCls.year} onChange={e => setNewCls(p => ({ ...p, year: e.target.value }))} />
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest cursor-pointer" onClick={addCls}>Хадгалах</button>
            <button className="px-8 py-3 bg-white text-slate-400 rounded-xl font-black text-[10px] uppercase tracking-widest border border-slate-200 cursor-pointer" onClick={() => setShowAdd(false)}>Цуцлах</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map(cls => {
          const isEditing = editId === cls.id;
          return (
            <div key={cls.id} className={`group bg-white rounded-[32px] border transition-all p-6 ${isEditing ? 'border-blue-500 shadow-xl' : 'border-slate-100 shadow-sm hover:border-slate-200'}`}>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isEditing ? 'bg-blue-600 text-white' : 'bg-slate-50 text-blue-600'}`}>
                    <BookOpen size={20} strokeWidth={2.5} />
                  </div>
                  <div>
                    {isEditing ? (
                      <input className="px-3 py-1 rounded-lg border border-blue-200 font-black text-sm w-24 outline-none" value={editFields.name} onChange={e => setEditFields(p => ({ ...p, name: e.target.value }))} />
                    ) : (
                      <h3 className="text-lg font-black text-slate-800 tracking-tight">{cls.name} анги</h3>
                    )}
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cls.year}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <button onClick={saveEdit} className="w-8 h-8 rounded-xl bg-green-500 text-white flex items-center justify-center border-none cursor-pointer"><Check size={16} /></button>
                      <button onClick={() => setEditId(null)} className="w-8 h-8 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center border-none cursor-pointer"><X size={16} /></button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(cls)} className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all border-none cursor-pointer"><Pencil size={14} /></button>
                      <button onClick={() => deleteCls(cls.id)} className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all border-none cursor-pointer"><Trash2 size={14} /></button>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/50">
                  <div className="flex items-center gap-2 text-slate-400">
                    <GraduationCap size={14} />
                    <span className="text-[10px] font-black uppercase">Удирдсан багш</span>
                  </div>
                  {isEditing ? (
                    <select className="px-2 py-1 rounded-lg border border-blue-100 text-xs font-bold" value={editFields.teacherId} onChange={e => setEditFields(p => ({ ...p, teacherId: e.target.value }))}>
                      {teachers?.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  ) : (
                    <span className="text-xs font-black text-slate-700">{cls.teacherName}</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 p-3 rounded-2xl border border-slate-50">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><Users size={14} /></div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase">Сурагч</p>
                      <p className="text-sm font-black text-slate-800">{cls.studentCount || 0}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-2xl border border-slate-50">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center"><DoorOpen size={14} /></div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase">Өрөө</p>
                      {isEditing ? (
                        <input className="w-12 px-1 border-b border-blue-200 text-sm font-black outline-none" value={editFields.room} onChange={e => setEditFields(p => ({ ...p, room: e.target.value }))} />
                      ) : (
                        <p className="text-sm font-black text-slate-800">{cls.room}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional chaining нэмсэн хэсэг: Subjects байхгүй байсан ч алдаа заахгүй */}
              {cls.subjects?.length > 0 && (
                <div className="mt-5 pt-4 border-t border-slate-50 flex flex-wrap gap-1.5">
                  {cls.subjects.slice(0, 3).map(s => (
                    <span key={s} className="px-2 py-1 bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-tighter italic">#{s}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}