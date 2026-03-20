import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom'; 
import { BookOpen, Eye, EyeOff, ShieldCheck, GraduationCap, Users } from 'lucide-react';

const DEMO_ACCOUNTS = [
  { role: 'admin',   label: 'Админ',   username: 'admin@school.com',   password: '123456',   icon: ShieldCheck, color: '#dc2626' },
  { role: 'teacher', label: 'Багш',    username: 'teacher@school.com',  password: '123456', icon: Users,         color: '#1d4ed8' },
  { role: 'student', label: 'Сурагч',  username: 'student@school.com',  password: '123456', icon: GraduationCap, color: '#0f172a' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate(); 
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // AuthContext-ийн login функцийг дуудах
      const result = await login(username, password);

      // Консол дээр ирж буй датаг шалгах (Debug хийхэд хэрэгтэй)
      console.log("Login Response:", result);

      // Хэрэв result дотор success эсвэл token байгаа бол нэвтэрсэн гэж үзнэ
      if (result && (result.success || result.token)) {
        // Role-оор нь хаашаа үсрэхийг шийдэх (жишээ нь: /admin, /teacher, /student)
        const userRole = (result.role || 'student').toLowerCase();
        navigate(`/${userRole}`);
      } else {
        // Хэрэв Backend-ээс алдааны мессеж ирсэн бол харуулах
        setError(result?.message || 'Имэйл эсвэл нууц үг буруу байна.');
      }
    } catch (err) {
      // Хэрэв сүлжээний алдаа эсвэл 401/500 алдаа гарвал энд барьж авна
      console.error("Login Error Details:", err);
      
      const serverErrorMessage = err.response?.data?.message || 'Сервертэй холбогдоход алдаа гарлаа. Дахин оролдоно уу.';
      setError(serverErrorMessage);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (acc) => {
    setUsername(acc.username);
    setPassword(acc.password);
    setError('');
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#0f172a' }}>
      {/* Зүүн талын хэсэг: Дизайн */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#1d4ed8' }}>
            <BookOpen size={22} color="white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">EduMicro</span>
        </div>

        <div>
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Ухаалаг<br />
            <span style={{ color: '#60a5fa' }}>Сургалт</span><br />
            Платформ
          </h1>
          <p className="text-lg" style={{ color: '#94a3b8' }}>
            Админ, багш, сурагч бүрт тохирсон дижитал боловсролын орчин.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-4">
            {[
              { label: 'Сурагч', value: '1,240+' },
              { label: 'Багш',   value: '64' },
              { label: 'Анги',   value: '42' },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-sm" style={{ color: '#94a3b8' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <p style={{ color: '#475569' }} className="text-sm">© 2026 EduMicro Platform. Монгол улс.</p>
      </div>

      {/* Баруун талын хэсэг: Форм */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl p-8" style={{ background: '#ffffff' }}>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#0f172a' }}>Нэвтрэх</h2>
            <p className="text-sm mb-6" style={{ color: '#64748b' }}>Мэдээллээ оруулж системд нэвтэрнэ үү</p>

            <div className="mb-6">
              <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#94a3b8' }}>Демо бүртгэл</p>
              <div className="grid grid-cols-3 gap-2">
                {DEMO_ACCOUNTS.map(acc => {
                  const Icon = acc.icon;
                  return (
                    <button
                      key={acc.role}
                      type="button"
                      onClick={() => fillDemo(acc)}
                      className="flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-center transition-all hover:scale-105"
                      style={{ borderColor: '#e2e8f0', cursor: 'pointer', background: '#f8fafc' }}
                    >
                      <Icon size={18} color={acc.color} />
                      <span className="text-xs font-semibold" style={{ color: acc.color }}>{acc.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-1.5" style={{ color: '#374151' }}>Имэйл хаяг</label>
                <input
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  type="email"
                  placeholder="admin@school.com"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-1.5" style={{ color: '#374151' }}>Нууц үг</label>
                <div className="relative">
                  <input
                    className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="mb-4 px-4 py-3 rounded-lg text-sm font-medium" style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca' }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all shadow-lg"
                style={{ 
                    background: loading ? '#94a3b8' : '#1d4ed8', 
                    cursor: loading ? 'not-allowed' : 'pointer' 
                }}
                disabled={loading}
              >
                {loading ? 'Нэвтэрч байна...' : 'Нэвтрэх'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}