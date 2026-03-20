import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import TeacherPage from './pages/TeacherPage';
import StudentPage from './pages/StudentPage';

export default function App() {
  const { currentUser } = useAuth();

  // Хэрэв хэрэглэгч нэвтрээгүй бол Login харуулна
  if (!currentUser) return <LoginPage />;

  // role утгыг жижиг үсэг рүү шилжүүлж шалгах
  const role = currentUser.role ? currentUser.role.toLowerCase() : '';

  switch (role) {
    case 'admin':   return <AdminPage />;
    case 'teacher': return <TeacherPage />;
    case 'student': return <StudentPage />;
    default:        return <LoginPage />;
  }
}