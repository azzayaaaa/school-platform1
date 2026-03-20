// src/data/mockData.js

// ===== ХЭРЭГЛЭГЧИД (Login-той холбогдох) =====
export const users = [
  { id: 'admin-1', role: 'admin', email: 'admin@school.com', name: 'Админ' },
  { id: 'tea1', role: 'teacher', email: 'teacher@school.com', name: 'Нарантуяа Болд' },
  { id: 'stu1', role: 'student', email: 'student@school.com', name: 'Батмөнх Дорж' },
];

// ===== БАГШ НАР =====
export const teachers = [
  {
    id: 'tea1',
    name: 'Нарантуяа Болд',
    subject: 'Математик',
    email: 'teacher@school.com',
    classes: ['10А', '10Б'],
    qualification: 'Магистр',
    experience: 12,
    schedule: 'Даваа-Баасан'
  },
  {
    id: 'tea2',
    name: 'Ганбаатар Очир',
    subject: 'Физик',
    email: 'ganbold@school.mn',
    classes: ['11А'],
    qualification: 'Доктор',
    experience: 8,
    schedule: 'Даваа-Баасан'
  }
];

// ===== СУРАГЧИД =====
export const students = [
  { id: 'stu1', name: 'Батмөнх Дорж', class: '10А', email: 'student@school.com', gpa: 87.4, studentId: 'S001', attendance: 95 },
  { id: 'stu2', name: 'Сарантуяа Нямаа', class: '10А', email: 'sarantuya@school.mn', gpa: 92.1, studentId: 'S002', attendance: 98 },
  { id: 'stu3', name: 'Энхбаяр Мөнх', class: '10Б', email: 'enkhbayar@school.mn', gpa: 78.5, studentId: 'S003', attendance: 88 },
  { id: 'stu4', name: 'Оюунчимэг Баяр', class: '10Б', email: 'oyunchimeg@school.mn', gpa: 95.3, studentId: 'S004', attendance: 99 },
];

// ===== АНГИУД =====
export const classes = [
  { id: 'cls1', name: '10А', teacherId: 'tea1', teacherName: 'Нарантуяа Болд', room: '201', year: '2024-2025', studentCount: 28 },
  { id: 'cls2', name: '10Б', teacherId: 'tea1', teacherName: 'Нарантуяа Болд', room: '202', year: '2024-2025', studentCount: 26 },
  { id: 'cls3', name: '11А', teacherId: 'tea2', teacherName: 'Ганбаатар Очир', room: '301', year: '2024-2025', studentCount: 25 },
];

// ===== ДҮНГИЙН МЭДЭЭЛЭЛ =====
export const gradesData = {
  'stu1': {
    subjects: [
      { name: 'Математик', q1: 85, q2: 88, q3: 82, q4: 90, avg: 86.3 },
      { name: 'Физик', q1: 78, q2: 82, q3: 80, q4: 85, avg: 81.3 },
      { name: 'Монгол хэл', q1: 90, q2: 92, q3: 88, q4: 94, avg: 91.0 },
    ]
  },
  'stu2': {
    subjects: [
      { name: 'Математик', q1: 95, q2: 92, q3: 94, q4: 96, avg: 94.3 },
      { name: 'Физик', q1: 88, q2: 90, q3: 92, q4: 94, avg: 91.0 },
    ]
  }
};

// ===== ГЭРИЙН ДААЛГАВАР =====
export const homeworkData = [
  {
    id: 'hw1', subject: 'Математик', title: 'Тэгшитгэл — §4.3 дасгал 1–20',
    dueDate: '2026-03-25', teacher: 'Нарантуяа Болд', status: 'pending', priority: 'high'
  },
  {
    id: 'hw2', subject: 'Физик', title: 'Ньютоны 2-р хуулийн бодлого',
    dueDate: '2026-03-26', teacher: 'Ганбаатар Очир', status: 'done', priority: 'medium'
  }
];

// ===== ХИЧЭЭЛИЙН ХУВААРЬ =====
export const scheduleData = [
  {
    day: 'Даваа',
    lessons: [
      { time: '08:00–08:40', subject: 'Математик', teacher: 'Нарантуяа Болд', room: '201' },
      { time: '08:50–09:30', subject: 'Физик', teacher: 'Ганбаатар Очир', room: '305' },
    ]
  },
  {
    day: 'Мягмар',
    lessons: [
      { time: '08:00–08:40', subject: 'Англи хэл', teacher: 'Сарнай Г.', room: '203' },
      { time: '08:50–09:30', subject: 'Монгол хэл', teacher: 'Энхжаргал Д.', room: '102' },
    ]
  }
];

// ===== ӨНГӨНИЙ ТОХИРГОО =====
export const subjectColors = {
  'Математик': { bg: '#dbeafe', text: '#1e40af', dot: '#1d4ed8' },
  'Физик': { bg: '#f0fdf4', text: '#166534', dot: '#16a34a' },
  'Монгол хэл': { bg: '#fef3c7', text: '#92400e', dot: '#d97706' },
  'default': { bg: '#f1f5f9', text: '#475569', dot: '#64748b' },
};

export const getSubjectColor = (subject) => subjectColors[subject] || subjectColors['default'];