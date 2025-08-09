import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Paper,
  Divider,
  Checkbox,
  FormControlLabel,
  Snackbar,
  Alert,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SendIcon from '@mui/icons-material/Send';

function Newsletter() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    empresa: '',
    cargo: '',
    aceptaTerminos: false,
  });

  const [errors, setErrors] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  // Función para manejar cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });

    // Limpiar error cuando el usuario comienza a escribir
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      });
    }
  };

  // Función para validar el formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.apellido.trim()) {
      newErrors.apellido = 'El apellido es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.empresa.trim()) {
      newErrors.empresa = 'La empresa es requerida';
    }

    if (!formData.aceptaTerminos) {
      newErrors.aceptaTerminos = 'Debes aceptar los términos y condiciones';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Aquí iría la lógica para enviar los datos a un servidor
      console.log('Datos del formulario:', formData);

      // Mostrar mensaje de éxito
      setSnackbarMessage('¡Te has suscrito correctamente al newsletter!');
      setSnackbarSeverity('success');
      setSnackbarOpen(true);

      // Resetear formulario
      setFormData({
        nombre: '',
        apellido: '',
        email: '',
        empresa: '',
        cargo: '',
        aceptaTerminos: false,
      });
    } else {
      // Mostrar mensaje de error
      setSnackbarMessage('Por favor, corrige los errores en el formulario.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  // Función para cerrar el Snackbar
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // Beneficios de suscribirse al newsletter
  const beneficios = [
    'Recibe actualizaciones sobre nuevos estándares de arquitectura',
    'Accede a contenido exclusivo sobre mejores prácticas',
    'Mantente informado sobre eventos y webinars de arquitectura',
    'Conoce casos de éxito y lecciones aprendidas',
    'Recibe notificaciones sobre nuevos documentos y recursos',
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Suscríbete a Nuestro Newsletter
        </Typography>
        <Typography variant="h6" paragraph align="center" color="text.secondary">
          Mantente al día con las últimas novedades en Arquitectura Empresarial
        </Typography>
        <Divider sx={{ mb: 4 }} />
      </Box>

      <Grid container spacing={4}>
        {/* Formulario de suscripción */}
        <Grid item xs={12} md={7}>
          <Paper elevation={3} className="newsletter-form">
            <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <EmailIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h5" component="h2">
                  Formulario de Suscripción
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    error={!!errors.nombre}
                    helperText={errors.nombre}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Apellido"
                    name="apellido"
                    value={formData.apellido}
                    onChange={handleChange}
                    error={!!errors.apellido}
                    helperText={errors.apellido}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Empresa"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    error={!!errors.empresa}
                    helperText={errors.empresa}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Cargo"
                    name="cargo"
                    value={formData.cargo}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="aceptaTerminos"
                        checked={formData.aceptaTerminos}
                        onChange={handleChange}
                        color="primary"
                      />
                    }
                    label="Acepto recibir comunicaciones y estoy de acuerdo con la política de privacidad"
                  />
                  {errors.aceptaTerminos && (
                    <Typography variant="caption" color="error">
                      {errors.aceptaTerminos}
                    </Typography>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    endIcon={<SendIcon />}
                    fullWidth
                  >
                    Suscribirme
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>

        {/* Beneficios de suscribirse */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Beneficios de Suscribirte
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <List>
                {beneficios.map((beneficio, index) => (
                  <ListItem key={index} disableGutters>
                    <ListItemIcon>
                      <CheckCircleOutlineIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={beneficio} />
                  </ListItem>
                ))}
              </List>

              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Frecuencia de Envío
                </Typography>
                <Typography paragraph>
                  Nuestro newsletter se envía mensualmente y contiene información relevante sobre
                  arquitectura empresarial, sin saturar tu bandeja de entrada.
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Puedes darte de baja en cualquier momento haciendo clic en el enlace que aparece
                  en cada correo.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Snackbar para mostrar mensajes */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default Newsletter;