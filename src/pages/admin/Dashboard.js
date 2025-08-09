import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DescriptionIcon from '@mui/icons-material/Description';
import ImageIcon from '@mui/icons-material/Image';
import SettingsIcon from '@mui/icons-material/Settings';
import { useAuth } from '../../context/AuthContext';
import { useCMS } from '../../context/CMSContext';

// Componentes de administración
import DocumentosAdmin from './DocumentosAdmin';
import GraficosAdmin from './GraficosAdmin';
import ConfiguracionAdmin from './ConfiguracionAdmin';

function Dashboard() {
  const [selectedSection, setSelectedSection] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { documentos, graficos } = useCMS();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Verificar si el usuario está autenticado
  if (!currentUser) {
    navigate('/admin/login');
    return null;
  }

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleSectionChange = (section) => {
    setSelectedSection(section);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const menuItems = [
    { id: 'dashboard', text: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'documentos', text: 'Documentos', icon: <DescriptionIcon /> },
    { id: 'graficos', text: 'Gráficos', icon: <ImageIcon /> },
    { id: 'configuracion', text: 'Configuración', icon: <SettingsIcon /> },
  ];

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="h6" noWrap component="div">
          Panel de Administración
        </Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.id}
            onClick={() => handleSectionChange(item.id)}
            selected={selectedSection === item.id}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem button onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Cerrar Sesión" />
        </ListItem>
      </List>
    </Box>
  );

  // Renderizar el contenido según la sección seleccionada
  const renderContent = () => {
    switch (selectedSection) {
      case 'documentos':
        return <DocumentosAdmin />;
      case 'graficos':
        return <GraficosAdmin />;
      case 'configuracion':
        return <ConfiguracionAdmin />;
      default:
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Dashboard
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6} lg={3}>
                <Paper
                  sx={{
                    p: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    height: 140,
                    bgcolor: 'primary.light',
                    color: 'white',
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    Documentos
                  </Typography>
                  <Typography variant="h3">{documentos.length}</Typography>
                  <Button
                    variant="text"
                    color="inherit"
                    onClick={() => handleSectionChange('documentos')}
                    sx={{ mt: 'auto', alignSelf: 'flex-start' }}
                  >
                    Gestionar
                  </Button>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6} lg={3}>
                <Paper
                  sx={{
                    p: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    height: 140,
                    bgcolor: 'secondary.light',
                    color: 'white',
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    Gráficos
                  </Typography>
                  <Typography variant="h3">{graficos.length}</Typography>
                  <Button
                    variant="text"
                    color="inherit"
                    onClick={() => handleSectionChange('graficos')}
                    sx={{ mt: 'auto', alignSelf: 'flex-start' }}
                  >
                    Gestionar
                  </Button>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6} lg={3}>
                <Paper
                  sx={{
                    p: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    height: 140,
                    bgcolor: 'success.light',
                    color: 'white',
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    Configuración
                  </Typography>
                  <Typography variant="body1">API Gemini</Typography>
                  <Button
                    variant="text"
                    color="inherit"
                    onClick={() => handleSectionChange('configuracion')}
                    sx={{ mt: 'auto', alignSelf: 'flex-start' }}
                  >
                    Configurar
                  </Button>
                </Paper>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h5" gutterBottom>
                Bienvenido al Panel de Administración
              </Typography>
              <Typography variant="body1" paragraph>
                Desde aquí puedes gestionar todo el contenido del Portal de Arquitectura Empresarial TI.
              </Typography>
              <Typography variant="body1" paragraph>
                Utiliza el menú lateral para navegar entre las diferentes secciones y administrar documentos, gráficos y la configuración del chatbot.
              </Typography>
            </Box>
          </Box>
        );
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Portal AE - Administración
          </Typography>
          <Button color="inherit" onClick={handleLogout} startIcon={<LogoutIcon />}>
            Salir
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: 250 }, flexShrink: { md: 0 } }}
        aria-label="mailbox folders"
      >
        {/* Drawer móvil */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
          }}
        >
          {drawer}
        </Drawer>

        {/* Drawer permanente */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - 250px)` },
          mt: '64px', // Altura del AppBar
        }}
      >
        <Container maxWidth="lg">{renderContent()}</Container>
      </Box>
    </Box>
  );
}

export default Dashboard;