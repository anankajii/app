import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useToast } from '../hooks/use-toast';
import {
  Calendar as CalendarIcon,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Save,
  Download,
  Filter
} from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { mockStudents, mockAttendance, mockClasses, getStudentsByClass } from '../mock';

export const AttendancePage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedClass, setSelectedClass] = useState('10A');
  const [attendance, setAttendance] = useState(mockAttendance);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('input'); // input, history, report
  const { toast } = useToast();

  const classStudents = getStudentsByClass(selectedClass);
  const filteredStudents = classStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const todayString = format(selectedDate, 'yyyy-MM-dd');
  const todayAttendance = attendance.filter(a => a.date === todayString);

  const getStudentAttendance = (studentId) => {
    return todayAttendance.find(a => a.studentId === studentId) || {
      studentId,
      date: todayString,
      status: 'present',
      time: '',
      notes: ''
    };
  };

  const updateAttendance = (studentId, field, value) => {
    const existingIndex = attendance.findIndex(
      a => a.studentId === studentId && a.date === todayString
    );

    if (existingIndex >= 0) {
      const updatedAttendance = [...attendance];
      updatedAttendance[existingIndex] = {
        ...updatedAttendance[existingIndex],
        [field]: value
      };
      setAttendance(updatedAttendance);
    } else {
      const newAttendance = {
        id: String(attendance.length + 1),
        studentId,
        date: todayString,
        status: 'present',
        time: '',
        notes: '',
        [field]: value
      };
      setAttendance([...attendance, newAttendance]);
    }
  };

  const saveAllAttendance = () => {
    toast({
      title: "Absensi Tersimpan",
      description: `Absensi kelas ${selectedClass} tanggal ${format(selectedDate, 'dd MMMM yyyy', { locale: id })} telah disimpan`,
    });
  };

  const getAttendanceStats = () => {
    const total = classStudents.length;
    const present = todayAttendance.filter(a => a.status === 'present').length;
    const absent = todayAttendance.filter(a => a.status === 'absent').length;
    const sick = todayAttendance.filter(a => a.status === 'sick').length;
    const permission = todayAttendance.filter(a => a.status === 'permission').length;

    return { total, present, absent, sick, permission };
  };

  const stats = getAttendanceStats();

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-800 border-green-200';
      case 'absent': return 'bg-red-100 text-red-800 border-red-200';
      case 'sick': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'permission': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present': return <CheckCircle className="h-4 w-4" />;
      case 'absent': return <XCircle className="h-4 w-4" />;
      case 'sick': return <AlertCircle className="h-4 w-4" />;
      case 'permission': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present': return 'Hadir';
      case 'absent': return 'Alpa';
      case 'sick': return 'Sakit';
      case 'permission': return 'Izin';
      default: return 'Hadir';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Absensi Siswa</h1>
        <p className="text-slate-600 mt-1">Kelola kehadiran siswa harian dan lihat rekap absensi</p>
      </div>

      <Tabs value={viewMode} onValueChange={setViewMode} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="input">Input Absensi</TabsTrigger>
          <TabsTrigger value="history">Riwayat</TabsTrigger>
          <TabsTrigger value="report">Laporan</TabsTrigger>
        </TabsList>

        <TabsContent value="input" className="space-y-6">
          {/* Controls */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex items-center gap-4">
                  <div>
                    <Label>Tanggal</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-[240px] justify-start text-left font-normal mt-1">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {format(selectedDate, 'dd MMMM yyyy', { locale: id })}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={(date) => date && setSelectedDate(date)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label>Kelas</Label>
                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                      <SelectTrigger className="w-[120px] mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {mockClasses.map((cls) => (
                          <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex-1">
                  <Label>Cari Siswa</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Cari nama atau NIS..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <Button onClick={saveAllAttendance} className="bg-slate-800 hover:bg-slate-700">
                  <Save className="h-4 w-4 mr-2" />
                  Simpan Absensi
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-5">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Total Siswa</p>
                    <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
                  </div>
                  <div className="bg-slate-100 p-2 rounded">
                    <CheckCircle className="h-5 w-5 text-slate-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Hadir</p>
                    <p className="text-2xl font-bold text-green-600">{stats.present}</p>
                  </div>
                  <div className="bg-green-100 p-2 rounded">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Sakit</p>
                    <p className="text-2xl font-bold text-yellow-600">{stats.sick}</p>
                  </div>
                  <div className="bg-yellow-100 p-2 rounded">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Izin</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.permission}</p>
                  </div>
                  <div className="bg-blue-100 p-2 rounded">
                    <Clock className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Alpa</p>
                    <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
                  </div>
                  <div className="bg-red-100 p-2 rounded">
                    <XCircle className="h-5 w-5 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Attendance List */}
          <Card>
            <CardHeader>
              <CardTitle>Daftar Absensi - Kelas {selectedClass}</CardTitle>
              <CardDescription>
                {format(selectedDate, 'dd MMMM yyyy', { locale: id })} • {filteredStudents.length} siswa
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredStudents.map((student, index) => {
                  const studentAttendance = getStudentAttendance(student.id);
                  return (
                    <div key={student.id} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg">
                      <div className="w-8 text-center text-sm text-slate-500">
                        {index + 1}
                      </div>
                      
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-slate-100 text-slate-600 text-sm">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-800">{student.name}</p>
                        <p className="text-sm text-slate-500">NIS: {student.studentId}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Select
                          value={studentAttendance.status}
                          onValueChange={(value) => updateAttendance(student.id, 'status', value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="present">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                Hadir
                              </div>
                            </SelectItem>
                            <SelectItem value="sick">
                              <div className="flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 text-yellow-600" />
                                Sakit
                              </div>
                            </SelectItem>
                            <SelectItem value="permission">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-blue-600" />
                                Izin
                              </div>
                            </SelectItem>
                            <SelectItem value="absent">
                              <div className="flex items-center gap-2">
                                <XCircle className="h-4 w-4 text-red-600" />
                                Alpa
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>

                        {studentAttendance.status === 'present' && (
                          <Input
                            type="time"
                            value={studentAttendance.time}
                            onChange={(e) => updateAttendance(student.id, 'time', e.target.value)}
                            className="w-28"
                          />
                        )}

                        <Input
                          placeholder="Catatan..."
                          value={studentAttendance.notes}
                          onChange={(e) => updateAttendance(student.id, 'notes', e.target.value)}
                          className="w-32"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredStudents.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                  Tidak ada siswa yang ditemukan
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Riwayat Absensi</CardTitle>
              <CardDescription>Lihat riwayat kehadiran siswa</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-slate-500">
                Fitur riwayat absensi akan segera hadir
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="report" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Laporan Absensi</CardTitle>
                  <CardDescription>Generate dan export laporan absensi</CardDescription>
                </div>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-slate-500">
                Fitur laporan absensi akan segera hadir
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};