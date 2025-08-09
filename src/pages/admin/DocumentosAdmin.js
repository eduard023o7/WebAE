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
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCMS } from '../../context/CMSContext';

function DocumentosAdmin() {
  const { documentos, addDocumento, updateDocumento, deleteDocumento } = useCMS();
  const [openDialog, setOpenDialog] = useState(false);
  const [currentDocumento, setCurrentDocumento] = useState(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    categoria: '',
    fechaPublicacion: '',
    tamano: '',
    thumbnail: '',
    pdfUrl: '',
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [documentoToDelete, setDocumentoToDelete] = useState(null);

  // Categorías disponibles
  const categorias = [
    'Aplicaciones',
    'Seguridad',
    'Datos',
    'Integración',
    'Gobierno',
    'Infraestructura',
    'Estrategia',
  ];

  const handleOpenDialog = (documento = null) => {
    if (documento) {
      setCurrentDocumento(documento);
      setFormData({
        titulo: documento.titulo,
        descripcion: documento.descripcion,
        categoria: documento.categoria,
        fechaPublicacion: documento.fechaPublicacion,
        tamano: documento.tamano,
        thumbnail: documento.thumbnail,
        pdfUrl: documento.pdfUrl,
      });
    } else {
      setCurrentDocumento(null);
      setFormData({
        titulo: '',
        descripcion: '',
        categoria: '',
        fechaPublicacion: new Date().toISOString().split('T')[0],
        tamano: '',
        thumbnail: 'https://source.unsplash.com/random?document',
        pdfUrl: '#',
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

    if (currentDocumento) {
      // Actualizar documento existente
      updateDocumento(currentDocumento.id, formData);
      setSnackbarMessage('Documento actualizado correctamente');
    } else {
      // Añadir nuevo documento
      addDocumento(formData);
      setSnackbarMessage('Documento añadido correctamente');
    }

    setSnackbarSeverity('success');
    setOpenSnackbar(true);
    handleCloseDialog();
  };

  const handleDeleteClick = (documento) => {
    setDocumentoToDelete(documento);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (documentoToDelete) {
      deleteDocumento(documentoToDelete.id);
      setSnackbarMessage('Documento eliminado correctamente');
      setSnackbarSeverity('success');
      setOpenSnackbar(true);
    }
    setDeleteConfirmOpen(false);
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'titulo', headerName: 'Título', width: 250 },
    { field: 'categoria', headerName: 'Categoría', width: 130 },
    { field: 'fechaPublicacion', headerName: 'Fecha', width: 130 },
    { field: 'tamano', headerName: 'Tamaño', width: 100 },
    { field: 'descargas', headerName: 'Descargas', width: 100 },
    {
      field: 'actions',
      headerName: 'Acciones',
      width: 120,
      renderCell: (params) => (
        <Box>
          <IconButton
            color="primary"
            size="small"
            onClick={() => handleOpenDialog(params.row)}
          >
            <EditIcon />
          </IconButton>
          <IconButton
            color="error"
            size="small"
            onClick={() => handleDeleteClick(params.row)}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Gestión de Documentos</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Nuevo Documento
        </Button>
      </Box>

      <Paper sx={{ width: '100%', mb: 2 }}>
        <DataGrid
          rows={documentos}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          disableSelectionOnClick
          autoHeight
          sx={{ minHeight: 400 }}
        />
      </Paper>

      {/* Diálogo para añadir/editar documento */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {currentDocumento ? 'Editar Documento' : 'Nuevo Documento'}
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
                name="fechaPublicacion"
                label="Fecha de Publicación"
                type="date"
                fullWidth
                required
                value={formData.fechaPublicacion}
                onChange={handleInputChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="tamano"
                label="Tamaño (ej: 2.4 MB)"
                fullWidth
                required
                value={formData.tamano}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="thumbnail"
                label="URL de la Miniatura"
                fullWidth
                value={formData.thumbnail}
                onChange={handleInputChange}
                helperText="URL de la imagen de vista previa"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                name="pdfUrl"
                label="URL del PDF"
                fullWidth
                value={formData.pdfUrl}
                onChange={handleInputChange}
                helperText="URL del documento PDF para descargar"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {currentDocumento ? 'Actualizar' : 'Añadir'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Diálogo de confirmación para eliminar */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que deseas eliminar el documento "{documentoToDelete?.titulo}"?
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

export default DocumentosAdmin;