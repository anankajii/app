import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Smartphone,
  Key,
  Copy,
  CheckCircle
} from 'lucide-react';
import { mockStudents, mockClasses, getStudentsByClass } from '../mock';

export const StudentsPage = () => {
  const [students, setStudents] = useState(mockStudents);
  const [selectedClass, setSelectedClass] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isMobileAccountDialogOpen, setIsMobileAccountDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [generatedAccount, setGeneratedAccount] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    class: '',
    studentId: '',
    phone: '',
    parentName: '',
    parentPhone: '',
    address: '',
    birthDate: ''
  });

  const filteredStudents = students.filter(student => {
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.parentName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClass && matchesSearch;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      class: '',
      studentId: '',
      phone: '',
      parentName: '',
      parentPhone: '',
      address: '',
      birthDate: ''
    });
  };

  const generateStudentId = () => {
    const lastId = Math.max(...students.map(s => parseInt(s.studentId.replace('STU', ''))));
    return `STU${String(lastId + 1).padStart(3, '0')}`;
  };

  const generateMobileAccount = (student) => {
    const username = `parent_${student.studentId.toLowerCase()}`;
    const password = Math.random().toString(36).slice(-8);
    const account = {
      username,
      password,
      parentName: student.parentName,
      studentName: student.name,
      studentId: student.studentId,
      createdAt: new Date().toLocaleString('id-ID')
    };
    setGeneratedAccount(account);
    setIsMobileAccountDialogOpen(true);
    
    toast({
      title: "Akun Mobile Berhasil Dibuat",
      description: `Akun untuk ${student.parentName} telah dibuat`,
    });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Berhasil Disalin",
      description: "Data telah disalin ke clipboard",
    });
  };

  const handleAddStudent = () => {
    const newStudent = {
      id: String(students.length + 1),
      ...formData,
      studentId: formData.studentId || generateStudentId(),
      status: 'active'
    };
    
    setStudents([...students, newStudent]);
    setIsAddDialogOpen(false);
    resetForm();
    
    toast({
      title: "Siswa Berhasil Ditambahkan",
      description: `${newStudent.name} telah ditambahkan ke database`,
    });
  };

  const handleEditStudent = () => {
    setStudents(students.map(s => 
      s.id === selectedStudent.id ? { ...selectedStudent, ...formData } : s
    ));
    setIsEditDialogOpen(false);
    setSelectedStudent(null);
    resetForm();
    
    toast({
      title: "Data Siswa Diperbarui",
      description: "Perubahan telah disimpan",
    });
  };

  const handleDeleteStudent = (studentId) => {
    setStudents(students.filter(s => s.id !== studentId));
    toast({
      title: "Siswa Dihapus",
      description: "Data siswa telah dihapus dari database",
    });
  };

  const openEditDialog = (student) => {
    setSelectedStudent(student);
    setFormData({
      name: student.name,
      class: student.class,
      studentId: student.studentId,
      phone: student.phone,
      parentName: student.parentName,
      parentPhone: student.parentPhone,
      address: student.address,
      birthDate: student.birthDate
    });
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Data Siswa</h1>
          <p className="text-slate-600 mt-1">Kelola data siswa dan generate akun mobile untuk orang tua</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-slate-800 hover:bg-slate-700">
              <Plus className="h-4 w-4 mr-2" />
              Tambah Siswa
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Siswa Baru</DialogTitle>
              <DialogDescription>
                Masukkan data siswa baru untuk ditambahkan ke sistem
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Nama lengkap siswa"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="class">Kelas</Label>
                <Select value={formData.class} onValueChange={(value) => setFormData({...formData, class: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih kelas" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockClasses.map((cls) => (
                      <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentId">NIS (Opsional)</Label>
                <Input
                  id="studentId"
                  value={formData.studentId}
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                  placeholder="Auto-generated jika kosong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">No. HP Siswa</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="08xxxxxxxxxx"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="parentName">Nama Orang Tua</Label>
                <Input
                  id="parentName"
                  value={formData.parentName}
                  onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                  placeholder="Nama orang tua/wali"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="parentPhone">No. HP Orang Tua</Label>
                <Input
                  id="parentPhone"
                  value={formData.parentPhone}
                  onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                  placeholder="08xxxxxxxxxx"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="birthDate">Tanggal Lahir</Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="address">Alamat</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="Alamat lengkap siswa"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={handleAddStudent} disabled={!formData.name || !formData.class || !formData.parentName}>
                Tambah Siswa
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Cari nama siswa, NIS, atau nama orang tua..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kelas</SelectItem>
                  {mockClasses.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-slate-100 text-slate-600">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{student.name}</CardTitle>
                    <CardDescription>NIS: {student.studentId}</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700">
                  {student.class}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="h-4 w-4" />
                  <span>{student.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="h-4 w-4" />
                  <span className="line-clamp-1">{student.address}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(student.birthDate).toLocaleDateString('id-ID')}</span>
                </div>
              </div>
              
              <div className="border-t pt-3">
                <p className="text-sm font-medium text-slate-700 mb-1">Orang Tua/Wali:</p>
                <p className="text-sm text-slate-600">{student.parentName}</p>
                <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
                  <Phone className="h-3 w-3" />
                  <span>{student.parentPhone}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => generateMobileAccount(student)}
                >
                  <Smartphone className="h-3 w-3 mr-1" />
                  Generate Akun
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openEditDialog(student)}
                >
                  <Edit className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDeleteStudent(student.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-slate-500">Tidak ada siswa yang ditemukan</p>
          </CardContent>
        </Card>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Data Siswa</DialogTitle>
            <DialogDescription>
              Perbarui informasi siswa
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Nama Lengkap</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-class">Kelas</Label>
              <Select value={formData.class} onValueChange={(value) => setFormData({...formData, class: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mockClasses.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-phone">No. HP Siswa</Label>
              <Input
                id="edit-phone"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-parentName">Nama Orang Tua</Label>
              <Input
                id="edit-parentName"
                value={formData.parentName}
                onChange={(e) => setFormData({...formData, parentName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-parentPhone">No. HP Orang Tua</Label>
              <Input
                id="edit-parentPhone"
                value={formData.parentPhone}
                onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-birthDate">Tanggal Lahir</Label>
              <Input
                id="edit-birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="edit-address">Alamat</Label>
              <Textarea
                id="edit-address"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleEditStudent}>
              Simpan Perubahan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mobile Account Dialog */}
      <Dialog open={isMobileAccountDialogOpen} onOpenChange={setIsMobileAccountDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Akun Mobile Berhasil Dibuat
            </DialogTitle>
            <DialogDescription>
              Bagikan informasi login ini kepada orang tua untuk mengakses aplikasi mobile
            </DialogDescription>
          </DialogHeader>
          {generatedAccount && (
            <div className="space-y-4 py-4">
              <div className="bg-slate-50 p-4 rounded-lg space-y-3">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Username</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input value={generatedAccount.username} readOnly className="font-mono text-sm" />
                    <Button size="sm" variant="outline" onClick={() => copyToClipboard(generatedAccount.username)}>
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-slate-700">Password</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input value={generatedAccount.password} readOnly className="font-mono text-sm" />
                    <Button size="sm" variant="outline" onClick={() => copyToClipboard(generatedAccount.password)}>
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <div className="border-t pt-3 space-y-1">
                  <p className="text-sm"><strong>Nama Orang Tua:</strong> {generatedAccount.parentName}</p>
                  <p className="text-sm"><strong>Siswa:</strong> {generatedAccount.studentName} ({generatedAccount.studentId})</p>
                  <p className="text-sm text-slate-500"><strong>Dibuat:</strong> {generatedAccount.createdAt}</p>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  💡 <strong>Tips:</strong> Sarankan orang tua untuk mengganti password setelah login pertama kali
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button 
              onClick={() => copyToClipboard(`Username: ${generatedAccount?.username}\nPassword: ${generatedAccount?.password}`)}
              className="flex-1"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy Semua
            </Button>
            <Button variant="outline" onClick={() => setIsMobileAccountDialogOpen(false)}>
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};