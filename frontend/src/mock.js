// Mock data for School Management System

export const mockUsers = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@school.edu',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '2', 
    name: 'Michael Chen',
    email: 'michael@school.edu',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
  }
];

export const mockStudents = [
  {
    id: '1',
    name: 'Ahmad Rahman',
    class: '10A',
    studentId: 'STU001',
    phone: '081234567890',
    parentName: 'Budi Rahman',
    parentPhone: '081234567891',
    address: 'Jl. Merdeka No. 123',
    birthDate: '2008-05-15',
    status: 'active'
  },
  {
    id: '2',
    name: 'Siti Nurhaliza',
    class: '10A', 
    studentId: 'STU002',
    phone: '081234567892',
    parentName: 'Sari Dewi',
    parentPhone: '081234567893',
    address: 'Jl. Pancasila No. 456',
    birthDate: '2008-03-22',
    status: 'active'
  },
  {
    id: '3',
    name: 'Rizki Pratama',
    class: '10B',
    studentId: 'STU003', 
    phone: '081234567894',
    parentName: 'Agus Pratama',
    parentPhone: '081234567895',
    address: 'Jl. Diponegoro No. 789',
    birthDate: '2008-07-10',
    status: 'active'
  },
  {
    id: '4',
    name: 'Maya Sari',
    class: '11A',
    studentId: 'STU004',
    phone: '081234567896', 
    parentName: 'Indira Sari',
    parentPhone: '081234567897',
    address: 'Jl. Sudirman No. 321',
    birthDate: '2007-11-05',
    status: 'active'
  }
];

export const mockAttendance = [
  {
    id: '1',
    studentId: '1',
    date: '2024-01-15',
    status: 'present',
    time: '07:30',
    notes: ''
  },
  {
    id: '2', 
    studentId: '2',
    date: '2024-01-15',
    status: 'present',
    time: '07:45',
    notes: ''
  },
  {
    id: '3',
    studentId: '3', 
    date: '2024-01-15',
    status: 'sick',
    time: '',
    notes: 'Demam tinggi'
  },
  {
    id: '4',
    studentId: '4',
    date: '2024-01-15', 
    status: 'present',
    time: '07:25',
    notes: ''
  }
];

export const mockPermissions = [
  {
    id: '1',
    studentId: '3',
    type: 'sick',
    reason: 'Demam tinggi dan batuk',
    startDate: '2024-01-15',
    endDate: '2024-01-16', 
    status: 'approved',
    submittedBy: 'Agus Pratama',
    submittedAt: '2024-01-14T20:30:00Z',
    approvedBy: 'Sarah Johnson',
    approvedAt: '2024-01-15T07:00:00Z',
    notes: 'Disetujui, semoga lekas sembuh'
  },
  {
    id: '2',
    studentId: '2',
    type: 'permission',
    reason: 'Acara keluarga penting',
    startDate: '2024-01-18',
    endDate: '2024-01-18',
    status: 'pending', 
    submittedBy: 'Sari Dewi',
    submittedAt: '2024-01-16T15:45:00Z',
    approvedBy: '',
    approvedAt: '',
    notes: ''
  }
];

export const mockAnnouncements = [
  {
    id: '1',
    title: 'Libur Semester Ganjil',
    content: 'Libur semester ganjil akan dilaksanakan pada tanggal 20-30 Januari 2024. Masuk kembali pada tanggal 1 Februari 2024.',
    author: 'Sarah Johnson',
    createdAt: '2024-01-10T10:00:00Z',
    priority: 'high',
    published: true
  },
  {
    id: '2',
    title: 'Rapat Orang Tua Siswa', 
    content: 'Rapat orang tua siswa akan diadakan pada hari Sabtu, 25 Januari 2024 pukul 09:00 WIB di aula sekolah.',
    author: 'Michael Chen',
    createdAt: '2024-01-12T14:30:00Z',
    priority: 'medium',
    published: true
  },
  {
    id: '3',
    title: 'Lomba Karya Tulis Ilmiah',
    content: 'Pendaftaran lomba karya tulis ilmiah dibuka hingga tanggal 31 Januari 2024. Daftar ke guru BK.',
    author: 'Sarah Johnson', 
    createdAt: '2024-01-13T16:15:00Z',
    priority: 'low',
    published: true
  }
];

export const mockEvents = [
  {
    id: '1',
    title: 'Ujian Tengah Semester',
    description: 'Pelaksanaan UTS untuk semua kelas',
    startDate: '2024-02-05',
    endDate: '2024-02-09',
    type: 'exam',
    location: 'Semua ruang kelas'
  },
  {
    id: '2',
    title: 'Peringatan Hari Kartini', 
    description: 'Lomba busana adat dan pertunjukan seni',
    startDate: '2024-04-21',
    endDate: '2024-04-21',
    type: 'celebration',
    location: 'Aula sekolah'
  },
  {
    id: '3',
    title: 'Study Tour Kelas 11',
    description: 'Kunjungan edukatif ke museum dan tempat bersejarah',
    startDate: '2024-03-15', 
    endDate: '2024-03-17',
    type: 'trip',
    location: 'Jakarta & Bogor'
  }
];

export const mockGallery = [
  {
    id: '1',
    title: 'Upacara Bendera',
    description: 'Upacara bendera hari Senin',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    uploadedBy: 'Sarah Johnson',
    uploadedAt: '2024-01-15T08:00:00Z',
    album: 'Kegiatan Rutin'
  },
  {
    id: '2',
    title: 'Pembelajaran di Kelas', 
    description: 'Suasana pembelajaran matematika kelas 10A',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop',
    uploadedBy: 'Michael Chen',
    uploadedAt: '2024-01-14T10:30:00Z',
    album: 'Kegiatan Pembelajaran'
  },
  {
    id: '3',
    title: 'Lomba Kebersihan Kelas',
    description: 'Penilaian lomba kebersihan kelas',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop',
    uploadedBy: 'Sarah Johnson',
    uploadedAt: '2024-01-13T14:20:00Z', 
    album: 'Kegiatan Sekolah'
  }
];

export const mockClasses = [
  { id: '10A', name: '10A', studentCount: 25 },
  { id: '10B', name: '10B', studentCount: 23 },
  { id: '11A', name: '11A', studentCount: 24 },
  { id: '11B', name: '11B', studentCount: 22 },
  { id: '12A', name: '12A', studentCount: 21 },
  { id: '12B', name: '12B', studentCount: 20 }
];

// Helper functions
export const getStudentsByClass = (className) => {
  return mockStudents.filter(student => student.class === className);
};

export const getTodayAttendance = () => {
  const today = new Date().toISOString().split('T')[0];
  return mockAttendance.filter(attendance => attendance.date === today);
};

export const getPendingPermissions = () => {
  return mockPermissions.filter(permission => permission.status === 'pending');
};

export const getRecentAnnouncements = (limit = 3) => {
  return mockAnnouncements
    .filter(announcement => announcement.published)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit);
};

export const getUpcomingEvents = (limit = 5) => {
  const today = new Date().toISOString().split('T')[0];
  return mockEvents
    .filter(event => event.startDate >= today)
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(0, limit);
};