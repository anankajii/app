import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { useToast } from '../hooks/use-toast';
import {
  Plus,
  Search,
  Image as ImageIcon,
  Upload,
  Trash2,
  Calendar,
  User,
  Eye
} from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { mockGallery } from '../mock';

export const GalleryPage = () => {
  const [gallery, setGallery] = useState(mockGallery);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const { toast } = useToast();

  const filteredGallery = gallery.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.album.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteImage = (imageId) => {
    setGallery(gallery.filter(img => img.id !== imageId));
    toast({
      title: "Foto Dihapus",
      description: "Foto telah dihapus dari galeri",
    });
  };

  const handleUploadImage = () => {
    const newImage = {
      id: String(gallery.length + 1),
      title: "Foto Baru",
      description: "Foto yang baru diupload",
      imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
      uploadedBy: "Sarah Johnson",
      uploadedAt: new Date().toISOString(),
      album: "Kegiatan Sekolah"
    };
    
    setGallery([newImage, ...gallery]);
    setIsUploadDialogOpen(false);
    
    toast({
      title: "Foto Berhasil Diupload",
      description: "Foto telah ditambahkan ke galeri",
    });
  };

  const openViewDialog = (image) => {
    setSelectedImage(image);
    setIsViewDialogOpen(true);
  };

  const albums = [...new Set(gallery.map(item => item.album))];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Galeri Dokumentasi</h1>
          <p className="text-slate-600 mt-1">Kelola foto kegiatan sekolah untuk aplikasi mobile</p>
        </div>
        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-slate-800 hover:bg-slate-700">
              <Plus className="h-4 w-4 mr-2" />
              Upload Foto
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload Foto Baru</DialogTitle>
              <DialogDescription>
                Upload foto kegiatan sekolah ke galeri
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 mb-2">Klik untuk memilih file atau drag & drop</p>
                <p className="text-slate-400 text-sm">PNG, JPG hingga 10MB</p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={handleUploadImage}>
                Upload Foto
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Foto</p>
                <p className="text-2xl font-bold text-slate-800">{gallery.length}</p>
              </div>
              <div className="bg-slate-100 p-2 rounded">
                <ImageIcon className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Album</p>
                <p className="text-2xl font-bold text-slate-800">{albums.length}</p>
              </div>
              <div className="bg-blue-100 p-2 rounded">
                <ImageIcon className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Bulan Ini</p>
                <p className="text-2xl font-bold text-slate-800">2</p>
              </div>
              <div className="bg-green-100 p-2 rounded">
                <Calendar className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Minggu Ini</p>
                <p className="text-2xl font-bold text-slate-800">1</p>
              </div>
              <div className="bg-purple-100 p-2 rounded">
                <Upload className="h-5 w-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="Cari foto, deskripsi, atau album..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Gallery Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredGallery.map((image) => (
          <Card key={image.id} className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
            <div className="aspect-video bg-slate-100 relative overflow-hidden">
              <img 
                src={image.imageUrl} 
                alt={image.title}
                className="w-full h-full object-cover transition-transform hover:scale-105"
                onClick={() => openViewDialog(image)}
              />
              <div className="absolute top-3 right-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteImage(image.id);
                  }}
                  className="bg-red-600 border-red-600 text-white hover:bg-red-700"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-slate-800 line-clamp-1">{image.title}</h3>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => openViewDialog(image)}
                  className="p-1"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
              
              <p className="text-slate-600 text-sm mb-3 line-clamp-2">
                {image.description}
              </p>
              
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  {image.album}
                </Badge>
                <div className="text-xs text-slate-500">
                  {format(new Date(image.uploadedAt), 'dd MMM', { locale: id })}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                <User className="h-3 w-3" />
                <span>{image.uploadedBy}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredGallery.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <ImageIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">Tidak ada foto yang ditemukan</p>
          </CardContent>
        </Card>
      )}

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedImage.title}</DialogTitle>
                <DialogDescription>
                  {selectedImage.description}
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-4">
                <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden">
                  <img 
                    src={selectedImage.imageUrl} 
                    alt={selectedImage.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-slate-700">Album</p>
                    <p className="text-slate-600">{selectedImage.album}</p>
                  </div>
                  <div>
                    <p className="font-medium text-slate-700">Diupload oleh</p>
                    <p className="text-slate-600">{selectedImage.uploadedBy}</p>
                  </div>
                  <div>
                    <p className="font-medium text-slate-700">Tanggal Upload</p>
                    <p className="text-slate-600">
                      {format(new Date(selectedImage.uploadedAt), 'dd MMMM yyyy, HH:mm', { locale: id })}
                    </p>
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                  Tutup
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};