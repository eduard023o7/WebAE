import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';

// Contextos
import { AuthProvider, useAuth } from './context/AuthContext';
import { CMSProvider } from './context/CMSContext';

// Componentes
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

// Páginas
import Home from './pages/Home';
import ModeloAE from './pages/ModeloAE';
import Documentos from './pages/Documentos';
import Graficos from './pages/Graficos';
import Newsletter from './pages/Newsletter';

// Páginas de Administrador
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import DocumentosAdmin from './pages/admin/DocumentosAdmin';
import GraficosAdmin from './pages/admin/GraficosAdmin';
import ConfiguracionAdmin from './pages/admin/ConfiguracionAdmin';

// Componente para rutas protegidas de administrador
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <CMSProvider>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Box component="main" sx={{ flexGrow: 1, py: 3 }}>
            <Routes>
              {/* Rutas públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/modelo-ae" element={<ModeloAE />} />
              <Route path="/documentos" element={<Documentos />} />
              <Route path="/graficos" element={<Graficos />} />
              <Route path="/newsletter" element={<Newsletter />} />
              
              {/* Rutas de administrador */}
              <Route path="/admin/login" element={<Login />} />
              <Route path="/admin" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/documentos" element={
                <ProtectedRoute>
                  <DocumentosAdmin />
                </ProtectedRoute>
              } />
              <Route path="/admin/graficos" element={
                <ProtectedRoute>
                  <GraficosAdmin />
                </ProtectedRoute>
              } />
              <Route path="/admin/configuracion" element={
                <ProtectedRoute>
                  <ConfiguracionAdmin />
                </ProtectedRoute>
              } />
            </Routes>
          </Box>
          <Footer />
          <Chatbot />
        </Box>
      </CMSProvider>
    </AuthProvider>
  );
}

export default App;