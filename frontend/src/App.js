import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Layout } from "./components/Layout";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { StudentsPage } from "./components/StudentsPage";
import { AttendancePage } from "./components/AttendancePage";
import { PermissionsPage } from "./components/PermissionsPage";
import { AnnouncementsPage } from "./components/AnnouncementsPage";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-slate-800 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" replace />;
};

// Placeholder components for other routes
const StudentsPage = () => (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold text-slate-800 mb-4">Data Siswa</h2>
    <p className="text-slate-600">Halaman manajemen data siswa akan segera hadir</p>
  </div>
);

const AttendancePage = () => (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold text-slate-800 mb-4">Absensi Siswa</h2>
    <p className="text-slate-600">Halaman absensi siswa akan segera hadir</p>
  </div>
);

const PermissionsPage = () => (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold text-slate-800 mb-4">Perizinan</h2>
    <p className="text-slate-600">Halaman perizinan akan segera hadir</p>
  </div>
);

const CalendarPage = () => (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold text-slate-800 mb-4">Kalender Akademik</h2>
    <p className="text-slate-600">Halaman kalender akademik akan segera hadir</p>
  </div>
);

const AnnouncementsPage = () => (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold text-slate-800 mb-4">Pengumuman</h2>
    <p className="text-slate-600">Halaman pengumuman akan segera hadir</p>
  </div>
);

const GalleryPage = () => (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold text-slate-800 mb-4">Galeri Dokumentasi</h2>
    <p className="text-slate-600">Halaman galeri dokumentasi akan segera hadir</p>
  </div>
);

const ReportsPage = () => (
  <div className="text-center py-12">
    <h2 className="text-2xl font-bold text-slate-800 mb-4">Laporan</h2>
    <p className="text-slate-600">Halaman laporan akan segera hadir</p>
  </div>
);

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="students" element={<StudentsPage />} />
              <Route path="attendance" element={<AttendancePage />} />
              <Route path="permissions" element={<PermissionsPage />} />
              <Route path="calendar" element={<CalendarPage />} />
              <Route path="announcements" element={<AnnouncementsPage />} />
              <Route path="gallery" element={<GalleryPage />} />
              <Route path="reports" element={<ReportsPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
