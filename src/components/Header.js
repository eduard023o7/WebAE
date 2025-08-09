import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Container,
  useMediaQuery,
  useTheme,
  Tooltip,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';

const navItems = [
  { name: 'Inicio', path: '/' },
  { name: 'Modelo AE', path: '/modelo-ae' },
  { name: 'Documentos', path: '/documentos' },
  { name: 'Gráficos', path: '/graficos' },
  { name: 'Newsletter', path: '/newsletter' },
];

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { currentUser, logout } = useAuth();
  const isAuthenticated = !!currentUser;
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        Arquitectura TI
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.name} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={item.path}
              sx={{ textAlign: 'center' }}
            >
              <ListItemText primary={item.name} />
            </ListItemButton>
          </ListItem>
        ))}
        <Divider sx={{ my: 1 }} />
        {isAuthenticated ? (
          <>
            <ListItem disablePadding>
              <ListItemButton
                component={RouterLink}
                to="/admin"
                sx={{ textAlign: 'center' }}
              >
                <ListItemText primary="Panel Admin" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={handleLogout}
                sx={{ textAlign: 'center' }}
              >
                <ListItemText primary="Cerrar Sesión" />
              </ListItemButton>
            </ListItem>
          </>
        ) : (
          <ListItem disablePadding>
            <ListItemButton
              component={RouterLink}
              to="/admin/login"
              sx={{ textAlign: 'center' }}
            >
              <ListItemText primary="Administrador" />
            </ListItemButton>
          </ListItem>
        )}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="static" component="nav">
        <Container maxWidth="lg">
          <Toolbar>
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}
            <Typography
              variant="h6"
              component={RouterLink}
              to="/"
              sx={{
                flexGrow: 1,
                display: { xs: 'none', sm: 'block' },
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              Portal de Arquitectura Empresarial TI
            </Typography>
            <Typography
              variant="h6"
              component={RouterLink}
              to="/"
              sx={{
                flexGrow: 1,
                display: { xs: 'block', sm: 'none' },
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              Arquitectura TI
            </Typography>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  component={RouterLink}
                  to={item.path}
                  sx={{ color: '#fff', mx: 1 }}
                >
                  {item.name}
                </Button>
              ))}
              
              {isAuthenticated ? (
                <>
                  <Tooltip title="Panel de Administrador">
                    <Button
                      component={RouterLink}
                      to="/admin"
                      sx={{ color: '#fff', mx: 1 }}
                      startIcon={<AdminPanelSettingsIcon />}
                    >
                      Admin
                    </Button>
                  </Tooltip>
                  <Tooltip title="Cerrar Sesión">
                    <Button
                      onClick={handleLogout}
                      sx={{ color: '#fff', mx: 1 }}
                      startIcon={<LogoutIcon />}
                    >
                      Salir
                    </Button>
                  </Tooltip>
                </>
              ) : (
                <Tooltip title="Acceso Administrador">
                  <Button
                    component={RouterLink}
                    to="/admin/login"
                    sx={{ color: '#fff', mx: 1 }}
                    startIcon={<AdminPanelSettingsIcon />}
                  >
                    Admin
                  </Button>
                </Tooltip>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </Box>
  );
}

export default Header;