import { useState } from 'react';
import { students, teachers } from '../../data/mockData';
import { Search, Plus, Pencil, Trash2, X, Check, UserPlus, Filter, MoreVertical } from 'lucide-react';

export default function UsersTable({ type = 'student' }) {
  const sourceData = type === 'student' ? students : teachers;
  const [data, setData] = useState(sourceData);
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);
  const [editFields, setEditFields] = useState({});
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({});

  const filtered = data.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    (u.email && u.email.toLowerCase().includes(search.toLowerCase()))
  );

  const startEdit = (user) => {
    setEditId(user.id);
    setEditFields({ ...user });
  };

  const saveEdit = () => {
    setData(prev => prev.map(u => u.id === editId ? { ...u, ...editFields } : u));
    setEditId(null);
  };

  const deleteUser = (id) => {
    if (window.confirm('Энэ хэрэглэгчийг устгахдаа итгэлтэй байна уу?')) {
      setData(prev => prev.filter(u => u.id !== id));
    }
  };

  const addUser = () => {
    const id = `u_${Date.now()}`;
    const studentId = `S${String(data.length + 1).padStart(3, '0')}`;
    setData(prev => [{ id, studentId, gpa: 0, attendance: 0, ...newUser }, ...prev]);
    setNewUser({});
    setShowAdd(false);
  };

  const getStatusColor = (val, type) => {
    if (type === 'gpa') {
      if (val >= 90) return { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' };
      if (val >= 75) return { bg: '#eff6ff', text: '#2563eb', border: '#dbeafe' };
      if (val >= 60) return { bg: '#fff7ed', text: '#ea580c', border: '#ffedd5' };
      return { bg: '#fef2f2', text: '#dc2626', border: '#fee2e2' };
    }
    if (val >= 90) return '#22c55e';
    if (val >= 80) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="animate-slide-in pb-10">
      {/* Search & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="relative group flex-1 max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input
            className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-slate-100 shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none font-bold text-sm transition-all"
            placeholder={type === 'student' ? 'Сурагчийн нэр, имэйлээр хайх...' : 'Багшийн нэрээр хайх...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <button className="p-3.5 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all shadow-sm cursor-pointer">
            <Filter size={18} />
          </button>
          <button 
            className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 border-none cursor-pointer"
            onClick={() => setShowAdd(true)}
          >
            <UserPlus size={16} strokeWidth={3} /> {type === 'student' ? 'Сурагч нэмэх' : 'Багш нэмэх'}
          </button>
        </div>
      </div>

      {/* Add Form */}
      {showAdd && (
        <div className="bg-blue-50/50 border-2 border-dashed border-blue-200 rounded-[32px] p-8 mb-8">
          <h4 className="text-xs font-black text-blue-900 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <Plus size={16} /> Шинэ бүртгэл үүсгэх
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <input className="px-4 py-3 rounded-xl border border-blue-100 font-bold text-sm outline-none focus:border-blue-500" placeholder="Овог Нэр" onChange={e => setNewUser(p => ({ ...p, name: e.target.value }))} />
            {type === 'student' ? (
              <>
                <input className="px-4 py-3 rounded-xl border border-blue-100 font-bold text-sm outline-none focus:border-blue-500" placeholder="Анги (Жишээ: 10А)" onChange={e => setNewUser(p => ({ ...p, class: e.target.value }))} />
                <input className="px-4 py-3 rounded-xl border border-blue-100 font-bold text-sm outline-none focus:border-blue-500" placeholder="Имэйл хаяг" onChange={e => setNewUser(p => ({ ...p, email: e.target.value }))} />
                <input className="px-4 py-3 rounded-xl border border-blue-100 font-bold text-sm outline-none focus:border-blue-500" placeholder="Утасны дугаар" onChange={e => setNewUser(p => ({ ...p, phone: e.target.value }))} />
              </>
            ) : (
              <>
                <input className="px-4 py-3 rounded-xl border border-blue-100 font-bold text-sm outline-none focus:border-blue-500" placeholder="Заадаг хичээл" onChange={e => setNewUser(p => ({ ...p, subject: e.target.value }))} />
                <input className="px-4 py-3 rounded-xl border border-blue-100 font-bold text-sm outline-none focus:border-blue-500" placeholder="Имэйл хаяг" onChange={e => setNewUser(p => ({ ...p, email: e.target.value }))} />
                <input className="px-4 py-3 rounded-xl border border-blue-100 font-bold text-sm outline-none focus:border-blue-500" placeholder="Туршлага (жил)" type="number" onChange={e => setNewUser(p => ({ ...p, experience: +e.target.value }))} />
              </>
            )}
          </div>
          <div className="flex gap-3">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest border-none cursor-pointer" onClick={addUser}>Бүртгэх</button>
            <button className="px-8 py-3 bg-white text-slate-400 rounded-xl font-black text-[10px] uppercase tracking-widest border border-slate-200 cursor-pointer" onClick={() => setShowAdd(false)}>Цуцлах</button>
          </div>
        </div>
      )}

      {/* Table Section */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Хэрэглэгч</th>
                {type === 'student' ? (
                  <>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Анги</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Холбоо барих</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Амжилт (GPA)</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Ирц</th>
                  </>
                ) : (
                  <>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Мэргэшил</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Имэйл</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Туршлага</th>
                  </>
                )}
                <th className="px-6 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Үйлдэл</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(user => {
                const isEditing = editId === user.id;
                const colors = type === 'student' ? getStatusColor(user.gpa, 'gpa') : null;
                return (
                  <tr key={user.id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-sm font-black shadow-lg shadow-blue-500/10">
                          {user.name.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          {isEditing ? (
                            <input className="px-2 py-1 rounded-lg border border-blue-200 font-bold text-sm w-40 outline-none" value={editFields.name} onChange={e => setEditFields(p => ({ ...p, name: e.target.value }))} />
                          ) : (
                            <span className="font-black text-slate-800 text-sm tracking-tight">{user.name}</span>
                          )}
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">ID: {user.studentId || user.id.slice(0, 5)}</span>
                        </div>
                      </div>
                    </td>
                    {type === 'student' ? (
                      <>
                        <td className="px-6 py-4">
                          {isEditing ? (
                            <input className="px-2 py-1 rounded-lg border border-blue-200 text-xs font-bold w-16 outline-none" value={editFields.class} onChange={e => setEditFields(p => ({ ...p, class: e.target.value }))} />
                          ) : (
                            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase">{user.class}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-slate-500 italic">{user.email}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1.5 rounded-xl text-xs font-black tracking-widest border" 
                                style={{ background: colors.bg, color: colors.text, borderColor: colors.border }}>
                            {user.gpa}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full rounded-full transition-all duration-1000" 
                                   style={{ width: `${user.attendance}%`, background: getStatusColor(user.attendance, 'attendance') }} />
                            </div>
                            <span className="text-[10px] font-black text-slate-400">{user.attendance}%</span>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-tight">{user.subject}</span>
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-slate-500">{user.email}</td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-black text-slate-800">{user.experience} <small className="text-slate-400 font-bold uppercase text-[9px]">жил</small></span>
                        </td>
                      </>
                    )}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {isEditing ? (
                          <>
                            <button onClick={saveEdit} className="w-8 h-8 rounded-xl bg-green-500 text-white flex items-center justify-center hover:bg-green-600 border-none cursor-pointer"><Check size={16} strokeWidth={3} /></button>
                            <button onClick={() => setEditId(null)} className="w-8 h-8 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center hover:bg-slate-200 border-none cursor-pointer"><X size={16} strokeWidth={3} /></button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => startEdit(user)} className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all border-none cursor-pointer opacity-0 group-hover:opacity-100"><Pencil size={14} /></button>
                            <button onClick={() => deleteUser(user.id)} className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all border-none cursor-pointer opacity-0 group-hover:opacity-100"><Trash2 size={14} /></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-slate-300" />
              </div>
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Илэрц олдсонгүй</p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between px-6">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Нийт {filtered.length} бичиг баримт</p>
      </div>
    </div>
  );
}