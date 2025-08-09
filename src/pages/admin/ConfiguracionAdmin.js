import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  Snackbar,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import SaveIcon from '@mui/icons-material/Save';
import { useCMS } from '../../context/CMSContext';

function ConfiguracionAdmin() {
  const { geminiApiKey, updateGeminiApiKey } = useCMS();
  const [apiKey, setApiKey] = useState(geminiApiKey || '');
  const [showApiKey, setShowApiKey] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  const handleSaveApiKey = () => {
    if (!apiKey.trim()) {
      setSnackbarMessage('Por favor, ingresa una API key válida');
      setSnackbarSeverity('error');
      setOpenSnackbar(true);
      return;
    }

    updateGeminiApiKey(apiKey.trim());
    setSnackbarMessage('API key de Gemini guardada correctamente');
    setSnackbarSeverity('success');
    setOpenSnackbar(true);
  };

  const toggleShowApiKey = () => {
    setShowApiKey(!showApiKey);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Configuración
      </Typography>

      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h5" gutterBottom>
          API de Gemini
        </Typography>
        <Typography variant="body1" paragraph>
          Configura la API key de Google Gemini para habilitar el chatbot en la aplicación.
          Esta clave se utilizará para generar respuestas contextuales basadas en el contenido
          de la web y documentación de Arquitectura Empresarial.
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              label="API Key de Gemini"
              fullWidth
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              type={showApiKey ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle api key visibility"
                      onClick={toggleShowApiKey}
                      edge="end"
                    >
                      {showApiKey ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              helperText="Ingresa tu API key de Google Gemini. Puedes obtenerla en https://ai.google.dev/"
            />
          </Grid>
          <Grid item xs={12}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<SaveIcon />}
              onClick={handleSaveApiKey}
            >
              Guardar API Key
            </Button>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Instrucciones para obtener una API Key de Gemini
          </Typography>
          <ol>
            <li>
              <Typography variant="body1" paragraph>
                Visita la página de Google AI Studio en{' '}
                <a href="https://ai.google.dev/" target="_blank" rel="noopener noreferrer">
                  https://ai.google.dev/
                </a>
              </Typography>
            </li>
            <li>
              <Typography variant="body1" paragraph>
                Inicia sesión con tu cuenta de Google
              </Typography>
            </li>
            <li>
              <Typography variant="body1" paragraph>
                Navega a la sección de API Keys
              </Typography>
            </li>
            <li>
              <Typography variant="body1" paragraph>
                Crea una nueva API Key y cópiala
              </Typography>
            </li>
            <li>
              <Typography variant="body1" paragraph>
                Pega la API Key en el campo de arriba y haz clic en "Guardar API Key"
              </Typography>
            </li>
          </ol>
        </Box>
      </Paper>

      {/* Snackbar para notificaciones */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={snackbarSeverity}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ConfiguracionAdmin;