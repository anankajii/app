import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useToast } from '../hooks/use-toast';
import {
  Clock,
  Check,
  X,
  AlertCircle,
  FileText,
  Calendar,
  User,
  MessageSquare,
  Search,
  Filter
} from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { mockPermissions, mockStudents } from '../mock';

export const PermissionsPage = () => {
  const [permissions, setPermissions] = useState(mockPermissions);
  const [selectedPermission, setSelectedPermission] = useState(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [approvalNotes, setApprovalNotes] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { toast } = useToast();

  const filteredPermissions = permissions.filter(permission => {
    const student = mockStudents.find(s => s.id === permission.studentId);
    const matchesSearch = student?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         permission.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         permission.submittedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || permission.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (permissionId, notes = '') => {
    setPermissions(prev => prev.map(p => 
      p.id === permissionId 
        ? { 
            ...p, 
            status: 'approved', 
            approvedBy: 'Sarah Johnson',
            approvedAt: new Date().toISOString(),
            notes: notes || 'Disetujui'
          }
        : p
    ));
    
    const permission = permissions.find(p => p.id === permissionId);
    const student = mockStudents.find(s => s.id === permission.studentId);
    
    toast({
      title: "Izin Disetujui",
      description: `Izin ${student?.name} telah disetujui`,
    });
    
    setIsDetailDialogOpen(false);
    setApprovalNotes('');
  };

  const handleReject = (permissionId, notes = '') => {
    setPermissions(prev => prev.map(p => 
      p.id === permissionId 
        ? { 
            ...p, 
            status: 'rejected', 
            approvedBy: 'Sarah Johnson',
            approvedAt: new Date().toISOString(),
            notes: notes || 'Ditolak'
          }
        : p
    ));
    
    const permission = permissions.find(p => p.id === permissionId);
    const student = mockStudents.find(s => s.id === permission.studentId);
    
    toast({
      title: "Izin Ditolak",
      description: `Izin ${student?.name} telah ditolak`,
    });
    
    setIsDetailDialogOpen(false);
    setApprovalNotes('');
  };

  const openDetailDialog = (permission) => {
    setSelectedPermission(permission);
    setApprovalNotes(permission.notes || '');
    setIsDetailDialogOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <Check className="h-4 w-4" />;
      case 'rejected': return <X className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return 'Disetujui';
      case 'rejected': return 'Ditolak';
      case 'pending': return 'Menunggu';
      default: return 'Menunggu';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'sick': return 'bg-red-100 text-red-800 border-red-200';
      case 'permission': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeText = (type) => {
    switch (type) {
      case 'sick': return 'Sakit';
      case 'permission': return 'Izin';
      default: return 'Lainnya';
    }
  };

  const pendingCount = permissions.filter(p => p.status === 'pending').length;
  const approvedCount = permissions.filter(p => p.status === 'approved').length;
  const rejectedCount = permissions.filter(p => p.status === 'rejected').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Perizinan Siswa</h1>
        <p className="text-slate-600 mt-1">Kelola permohonan izin dari aplikasi mobile orang tua</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Izin</p>
                <p className="text-2xl font-bold text-slate-800">{permissions.length}</p>
              </div>
              <div className="bg-slate-100 p-2 rounded">
                <FileText className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Menunggu</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
              </div>
              <div className="bg-yellow-100 p-2 rounded">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Disetujui</p>
                <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
              </div>
              <div className="bg-green-100 p-2 rounded">
                <Check className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Ditolak</p>
                <p className="text-2xl font-bold text-red-600">{rejectedCount}</p>
              </div>
              <div className="bg-red-100 p-2 rounded">
                <X className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all" onClick={() => setStatusFilter('all')}>
            Semua ({permissions.length})
          </TabsTrigger>
          <TabsTrigger value="pending" onClick={() => setStatusFilter('pending')}>
            Pending ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="approved" onClick={() => setStatusFilter('approved')}>
            Disetujui ({approvedCount})
          </TabsTrigger>
          <TabsTrigger value="rejected" onClick={() => setStatusFilter('rejected')}>
            Ditolak ({rejectedCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Cari nama siswa, orang tua, atau alasan..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Permissions List */}
          <div className="space-y-4">
            {filteredPermissions.map((permission) => {
              const student = mockStudents.find(s => s.id === permission.studentId);
              return (
                <Card key={permission.id} className="hover:shadow-md transition-shadow cursor-pointer" 
                      onClick={() => openDetailDialog(permission)}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-slate-100 text-slate-600">
                            {student?.name.split(' ').map(n => n[0]).join('') || 'N/A'}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-slate-800">{student?.name || 'Unknown'}</h3>
                            <Badge className={getTypeColor(permission.type)}>
                              {getTypeText(permission.type)}
                            </Badge>
                            <Badge className={getStatusColor(permission.status)}>
                              {getStatusIcon(permission.status)}
                              <span className="ml-1">{getStatusText(permission.status)}</span>
                            </Badge>
                          </div>
                          
                          <p className="text-slate-600 text-sm mb-2 line-clamp-2">
                            {permission.reason}
                          </p>
                          
                          <div className="flex items-center gap-4 text-sm text-slate-500">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span>{permission.submittedBy}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <span>
                                {format(new Date(permission.startDate), 'dd MMM', { locale: id })}
                                {permission.endDate !== permission.startDate && 
                                  ` - ${format(new Date(permission.endDate), 'dd MMM', { locale: id })}`
                                }
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{format(new Date(permission.submittedAt), 'dd/MM HH:mm', { locale: id })}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {permission.status === 'pending' && (
                        <div className="flex gap-2 ml-4">
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleApprove(permission.id);
                            }}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Check className="h-3 w-3 mr-1" />
                            Setujui
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReject(permission.id);
                            }}
                            className="text-red-600 border-red-200 hover:bg-red-50"
                          >
                            <X className="h-3 w-3 mr-1" />
                            Tolak
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredPermissions.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">Tidak ada permohonan izin yang ditemukan</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        {/* Copy the same content for other tabs */}
        <TabsContent value="pending" className="space-y-4">
          <div className="space-y-4">
            {filteredPermissions.filter(p => p.status === 'pending').map((permission) => {
              const student = mockStudents.find(s => s.id === permission.studentId);
              return (
                <Card key={permission.id} className="hover:shadow-md transition-shadow cursor-pointer" 
                      onClick={() => openDetailDialog(permission)}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-slate-100 text-slate-600">
                            {student?.name.split(' ').map(n => n[0]).join('') || 'N/A'}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-slate-800">{student?.name || 'Unknown'}</h3>
                            <Badge className={getTypeColor(permission.type)}>
                              {getTypeText(permission.type)}
                            </Badge>
                          </div>
                          
                          <p className="text-slate-600 text-sm mb-2 line-clamp-2">
                            {permission.reason}
                          </p>
                          
                          <div className="flex items-center gap-4 text-sm text-slate-500">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span>{permission.submittedBy}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <span>
                                {format(new Date(permission.startDate), 'dd MMM', { locale: id })}
                                {permission.endDate !== permission.startDate && 
                                  ` - ${format(new Date(permission.endDate), 'dd MMM', { locale: id })}`
                                }
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApprove(permission.id);
                          }}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Setujui
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReject(permission.id);
                          }}
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Tolak
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          <div className="text-center py-12 text-slate-500">
            Menampilkan izin yang telah disetujui
          </div>
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          <div className="text-center py-12 text-slate-500">
            Menampilkan izin yang ditolak
          </div>
        </TabsContent>
      </Tabs>

      {/* Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          {selectedPermission && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Detail Permohonan Izin
                </DialogTitle>
                <DialogDescription>
                  Review dan kelola permohonan izin dari orang tua
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6 py-4">
                {/* Student Info */}
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-slate-200 text-slate-600 text-lg">
                      {mockStudents.find(s => s.id === selectedPermission.studentId)?.name.split(' ').map(n => n[0]).join('') || 'N/A'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg text-slate-800">
                      {mockStudents.find(s => s.id === selectedPermission.studentId)?.name || 'Unknown'}
                    </h3>
                    <p className="text-slate-600">
                      NIS: {mockStudents.find(s => s.id === selectedPermission.studentId)?.studentId || 'Unknown'}
                    </p>
                    <p className="text-slate-600">
                      Kelas: {mockStudents.find(s => s.id === selectedPermission.studentId)?.class || 'Unknown'}
                    </p>
                  </div>
                  <div className="ml-auto">
                    <Badge className={getStatusColor(selectedPermission.status)}>
                      {getStatusIcon(selectedPermission.status)}
                      <span className="ml-1">{getStatusText(selectedPermission.status)}</span>
                    </Badge>
                  </div>
                </div>

                {/* Permission Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-700">Jenis Izin</Label>
                    <div className="mt-1">
                      <Badge className={getTypeColor(selectedPermission.type)}>
                        {getTypeText(selectedPermission.type)}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-700">Diajukan Oleh</Label>
                    <p className="text-slate-800 mt-1">{selectedPermission.submittedBy}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-700">Tanggal Mulai</Label>
                    <p className="text-slate-800 mt-1">
                      {format(new Date(selectedPermission.startDate), 'dd MMMM yyyy', { locale: id })}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-700">Tanggal Selesai</Label>
                    <p className="text-slate-800 mt-1">
                      {format(new Date(selectedPermission.endDate), 'dd MMMM yyyy', { locale: id })}
                    </p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-slate-700">Alasan</Label>
                  <p className="text-slate-800 mt-1 p-3 bg-slate-50 rounded-lg">
                    {selectedPermission.reason}
                  </p>
                </div>

                <div>
                  <Label className="text-sm font-medium text-slate-700">Waktu Pengajuan</Label>
                  <p className="text-slate-600 mt-1">
                    {format(new Date(selectedPermission.submittedAt), 'dd MMMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>

                {selectedPermission.status !== 'pending' && (
                  <div>
                    <Label className="text-sm font-medium text-slate-700">
                      {selectedPermission.status === 'approved' ? 'Disetujui' : 'Ditolak'} Oleh
                    </Label>
                    <p className="text-slate-800 mt-1">{selectedPermission.approvedBy}</p>
                    <p className="text-slate-600 text-sm">
                      {format(new Date(selectedPermission.approvedAt), 'dd MMMM yyyy, HH:mm', { locale: id })}
                    </p>
                  </div>
                )}

                {selectedPermission.status === 'pending' && (
                  <div>
                    <Label htmlFor="approval-notes" className="text-sm font-medium text-slate-700">
                      Catatan (Opsional)
                    </Label>
                    <Textarea
                      id="approval-notes"
                      value={approvalNotes}
                      onChange={(e) => setApprovalNotes(e.target.value)}
                      placeholder="Tambahkan catatan untuk orang tua..."
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                )}

                {selectedPermission.notes && (
                  <div>
                    <Label className="text-sm font-medium text-slate-700">Catatan</Label>
                    <p className="text-slate-800 mt-1 p-3 bg-slate-50 rounded-lg">
                      {selectedPermission.notes}
                    </p>
                  </div>
                )}
              </div>

              {selectedPermission.status === 'pending' && (
                <DialogFooter className="gap-2">
                  <Button variant="outline" onClick={() => setIsDetailDialogOpen(false)}>
                    Tutup
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleReject(selectedPermission.id, approvalNotes)}
                    className="text-red-600 border-red-200 hover:bg-red-50"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Tolak
                  </Button>
                  <Button
                    onClick={() => handleApprove(selectedPermission.id, approvalNotes)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Setujui
                  </Button>
                </DialogFooter>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};