import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Users,
  UserCheck,
  FileText,
  Calendar,
  Megaphone,
  Image as ImageIcon,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import {
  mockStudents,
  mockClasses,
  getTodayAttendance,
  getPendingPermissions,
  getRecentAnnouncements,
  getUpcomingEvents
} from '../mock';

export const Dashboard = () => {
  const todayAttendance = getTodayAttendance();
  const pendingPermissions = getPendingPermissions();
  const recentAnnouncements = getRecentAnnouncements();
  const upcomingEvents = getUpcomingEvents();

  const stats = [
    {
      title: 'Total Siswa',
      value: mockStudents.length,
      icon: Users,
      color: 'bg-blue-500',
      description: 'Siswa aktif'
    },
    {
      title: 'Hadir Hari Ini',
      value: todayAttendance.filter(a => a.status === 'present').length,
      icon: CheckCircle,
      color: 'bg-green-500',
      description: 'Dari ' + todayAttendance.length + ' siswa'
    },
    {
      title: 'Izin Pending',
      value: pendingPermissions.length,
      icon: Clock,
      color: 'bg-yellow-500',
      description: 'Perlu persetujuan'
    },
    {
      title: 'Kelas Aktif',
      value: mockClasses.length,
      icon: Users,
      color: 'bg-purple-500',
      description: 'Kelas tersedia'
    }
  ];

  const quickActions = [
    {
      title: 'Input Absensi',
      description: 'Catat kehadiran siswa hari ini',
      icon: UserCheck,
      link: '/attendance',
      color: 'bg-blue-500'
    },
    {
      title: 'Tambah Pengumuman',
      description: 'Buat pengumuman baru',
      icon: Megaphone,
      link: '/announcements',
      color: 'bg-green-500'
    },
    {
      title: 'Upload Foto',
      description: 'Tambah foto kegiatan',
      icon: ImageIcon,
      link: '/gallery',
      color: 'bg-purple-500'
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Selamat Datang di Dashboard
        </h1>
        <p className="text-slate-600">
          Kelola data sekolah dengan mudah dan efisien
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="transition-all duration-200 hover:shadow-lg border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-slate-800">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {stat.description}
                    </p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-800">
              <Plus className="h-5 w-5" />
              Aksi Cepat
            </CardTitle>
            <CardDescription>
              Akses fitur utama dengan satu klik
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.link}>
                  <div className="flex items-center gap-4 p-3 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200 cursor-pointer">
                    <div className={`${action.color} p-2 rounded-md`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-800 text-sm">
                        {action.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        {/* Pending Permissions */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-800">
              <FileText className="h-5 w-5" />
              Izin Pending
            </CardTitle>
            <CardDescription>
              Permohonan izin yang perlu disetujui
            </CardDescription>
          </CardHeader>
          <CardContent>
            {pendingPermissions.length === 0 ? (
              <p className="text-center text-slate-500 py-4">
                Tidak ada izin yang pending
              </p>
            ) : (
              <div className="space-y-4">
                {pendingPermissions.map((permission) => {
                  const student = mockStudents.find(s => s.id === permission.studentId);
                  return (
                    <div key={permission.id} className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>
                          {student?.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-800 text-sm">
                          {student?.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {permission.reason}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={permission.type === 'sick' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}>
                            {permission.type === 'sick' ? 'Sakit' : 'Izin'}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {permission.startDate}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <Link to="/permissions">
                  <Button variant="outline" size="sm" className="w-full">
                    Lihat Semua Izin
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Announcements */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-800">
              <Megaphone className="h-5 w-5" />
              Pengumuman Terbaru
            </CardTitle>
            <CardDescription>
              Pengumuman yang baru dipublikasi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnnouncements.map((announcement) => (
                <div key={announcement.id} className="border border-slate-200 rounded-lg p-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-medium text-slate-800 text-sm line-clamp-2">
                      {announcement.title}
                    </h4>
                    <Badge className={getPriorityColor(announcement.priority)}>
                      {announcement.priority === 'high' ? 'Tinggi' : 
                       announcement.priority === 'medium' ? 'Sedang' : 'Rendah'}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-2">
                    {announcement.content}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400">
                      {announcement.author}
                    </p>
                    <p className="text-xs text-slate-400">
                      {new Date(announcement.createdAt).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                </div>
              ))}
              <Link to="/announcements">
                <Button variant="outline" size="sm" className="w-full">
                  Lihat Semua Pengumuman
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Events */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-800">
            <Calendar className="h-5 w-5" />
            Kegiatan Mendatang
          </CardTitle>
          <CardDescription>
            Jadwal kegiatan dalam waktu dekat
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-slate-800 text-sm">
                    {event.title}
                  </h4>
                  <Badge variant="outline" className="text-xs">
                    {event.type === 'exam' ? 'Ujian' : 
                     event.type === 'celebration' ? 'Perayaan' : 
                     event.type === 'trip' ? 'Kunjungan' : event.type}
                  </Badge>
                </div>
                <p className="text-xs text-slate-600 mb-3 line-clamp-2">
                  {event.description}
                </p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3 text-slate-400" />
                    <p className="text-xs text-slate-500">
                      {new Date(event.startDate).toLocaleDateString('id-ID')}
                      {event.endDate !== event.startDate && 
                        ` - ${new Date(event.endDate).toLocaleDateString('id-ID')}`
                      }
                    </p>
                  </div>
                  <p className="text-xs text-slate-500">
                    📍 {event.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {upcomingEvents.length === 0 && (
            <p className="text-center text-slate-500 py-8">
              Tidak ada kegiatan yang dijadwalkan
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};