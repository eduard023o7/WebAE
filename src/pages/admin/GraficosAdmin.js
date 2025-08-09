import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Paper,
  IconButton,
  Snackbar,
  Alert,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCMS } from '../../context/CMSContext';

function GraficosAdmin() {
  const { graficos, addGrafico, updateGrafico, deleteGrafico } = useCMS();
  const [openDialog, setOpenDialog] = useState(false);
  const [currentGrafico, setCurrentGrafico] = useState(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    categoria: '',
    imagen: '',
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [graficoToDelete, setGraficoToDelete] = useState(null);

  // Categorías disponibles
  const categorias = [
    'Modelos',
    'Aplicaciones',
    'Integración',
    'Datos',
    'Seguridad',
    'Estrategia',
    'Infraestructura',
  ];

  const handleOpenDialog = (grafico = null) => {
    if (grafico) {
      setCurrentGrafico(grafico);
      setFormData({
        titulo: grafico.titulo,
        descripcion: grafico.descripcion,
        categoria: grafico.categoria,
        imagen: grafico.imagen,
      });
    } else {
      setCurrentGrafico(null);
      setFormData({
        titulo: '',
        descripcion: '',
        categoria: '',
        imagen: 'https://source.unsplash.com/random?architecture',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = () => {
    // Validación básica
    if (!formData.titulo || !formData.descripcion || !formData.categoria) {
      setSnackbarMessage('Por favor, completa los campos obligatorios');
      setSnackbarSeverity('error');
      setOpenSnackbar(true);
      return;
    }

    if (currentGrafico) {
      // Actualizar gráfico existente
      updateGrafico(currentGrafico.id, formData);
      setSnackbarMessage('Gráfico actualizado correctamente');
    } else {
      // Añadir nuevo gráfico
      addGrafico(formData);
      setSnackbarMessage('Gráfico añadido correctamente');
    }

    setSnackbarSeverity('success');
    setOpenSnackbar(true);
    handleCloseDialog();
  };

  const handleDeleteClick = (grafico) => {
    setGraficoToDelete(grafico);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (graficoToDelete) {
      deleteGrafico(graficoToDelete.id);
      setSnackbarMessage('Gráfico eliminado correctamente');
      setSnackbarSeverity('success');
      setOpenSnackbar(true);
    }
    setDeleteConfirmOpen(false);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Gestión de Gráficos</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Nuevo Gráfico
        </Button>
      </Box>

      <Grid container spacing={3}>
        {graficos.map((grafico) => (
          <Grid item xs={12} sm={6} md={4} key={grafico.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="200"
                image={grafico.imagen}
                alt={grafico.titulo}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="h2">
                  {grafico.titulo}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {grafico.descripcion}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Categoría: {grafico.categoria}
                </Typography>
              </CardContent>
              <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <IconButton
                  color="primary"
                  size="small"
                  onClick={() => handleOpenDialog(grafico)}
                  sx={{ mr: 1 }}
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  color="error"
                  size="small"
                  onClick={() => handleDeleteClick(grafico)}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Diálogo para añadir/editar gráfico */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {currentGrafico ? 'Editar Gráfico' : 'Nuevo Gráfico'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                name="titulo"
                label="Título"
                fullWidth
                required
                value={formData.titulo}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                name="descripcion"
                label="Descripción"
                fullWidth
                required
                multiline
                rows={3}
                value={formData.descripcion}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Categoría</InputLabel>
                <Select
                  name="categoria"
                  value={formData.categoria}
                  label="Categoría"
                  onChange={handleInputChange}
                >
                  {categorias.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="imagen"
                label="URL de la Imagen"
                fullWidth
                required
                value={formData.imagen}
                onChange={handleInputChange}
                helperText="URL de la imagen del gráfico"
              />
            </Grid>
            {formData.imagen && (
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Vista previa:
                </Typography>
                <Box
                  sx={{
                    width: '100%',
                    height: 200,
                    backgroundImage: `url(${formData.imagen})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: 1,
                  }}
                />
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {currentGrafico ? 'Actualizar' : 'Añadir'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Diálogo de confirmación para eliminar */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que deseas eliminar el gráfico "{graficoToDelete?.titulo}"?
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancelar</Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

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

export default GraficosAdmin;