import React from 'react';
import { Box, Container, Typography, Link, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) => theme.palette.grey[900],
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Portal de Arquitectura Empresarial TI
            </Typography>
            <Typography variant="body2">
              Proporcionando estándares y mejores prácticas para la arquitectura tecnológica de la empresa.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Enlaces Rápidos
            </Typography>
            <Link component={RouterLink} to="/" color="inherit" display="block" sx={{ mb: 1 }}>
              Inicio
            </Link>
            <Link component={RouterLink} to="/modelo-ae" color="inherit" display="block" sx={{ mb: 1 }}>
              Modelo AE
            </Link>
            <Link component={RouterLink} to="/documentos" color="inherit" display="block" sx={{ mb: 1 }}>
              Documentos
            </Link>
            <Link component={RouterLink} to="/graficos" color="inherit" display="block" sx={{ mb: 1 }}>
              Gráficos
            </Link>
            <Link component={RouterLink} to="/newsletter" color="inherit" display="block">
              Newsletter
            </Link>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Contacto
            </Typography>
            <Typography variant="body2" paragraph>
              Departamento de Arquitectura TI
            </Typography>
            <Typography variant="body2" paragraph>
              Email: arquitectura.ti@empresa.com
            </Typography>
            <Typography variant="body2">
              Teléfono: +123 456 7890
            </Typography>
          </Grid>
        </Grid>
        <Box mt={3}>
          <Typography variant="body2" align="center">
            {'© '}
            {new Date().getFullYear()}
            {' '}
            <Link color="inherit" href="#">
              Empresa
            </Link>
            {'. Todos los derechos reservados.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;