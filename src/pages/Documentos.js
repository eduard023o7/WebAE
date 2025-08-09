import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  InputAdornment,
  Divider,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';

// Datos de ejemplo para los documentos
const documentos = [
  {
    id: 1,
    titulo: 'Estándares de Arquitectura de Aplicaciones',
    descripcion: 'Guía de estándares para el diseño y desarrollo de aplicaciones empresariales.',
    categoria: 'Aplicaciones',
    fechaPublicacion: '2023-05-15',
    tamano: '2.4 MB',
    descargas: 145,
    thumbnail: 'https://source.unsplash.com/random?document',
    pdfUrl: '#',
  },
  {
    id: 2,
    titulo: 'Políticas de Seguridad en Arquitectura',
    descripcion: 'Documento que define las políticas de seguridad a implementar en la arquitectura tecnológica.',
    categoria: 'Seguridad',
    fechaPublicacion: '2023-04-22',
    tamano: '1.8 MB',
    descargas: 98,
    thumbnail: 'https://source.unsplash.com/random?security',
    pdfUrl: '#',
  },
  {
    id: 3,
    titulo: 'Modelo de Referencia de Datos',
    descripcion: 'Estándares para la gestión y modelado de datos en la organización.',
    categoria: 'Datos',
    fechaPublicacion: '2023-03-10',
    tamano: '3.2 MB',
    descargas: 112,
    thumbnail: 'https://source.unsplash.com/random?data',
    pdfUrl: '#',
  },
  {
    id: 4,
    titulo: 'Guía de Integración de Sistemas',
    descripcion: 'Estándares y mejores prácticas para la integración de sistemas empresariales.',
    categoria: 'Integración',
    fechaPublicacion: '2023-02-28',
    tamano: '2.1 MB',
    descargas: 87,
    thumbnail: 'https://source.unsplash.com/random?integration',
    pdfUrl: '#',
  },
  {
    id: 5,
    titulo: 'Arquitectura de Referencia Cloud',
    descripcion: 'Modelo de referencia para implementaciones en la nube pública, privada e híbrida.',
    categoria: 'Cloud',
    fechaPublicacion: '2023-01-15',
    tamano: '4.5 MB',
    descargas: 203,
    thumbnail: 'https://source.unsplash.com/random?cloud',
    pdfUrl: '#',
  },
  {
    id: 6,
    titulo: 'Estándares de Infraestructura Tecnológica',
    descripcion: 'Lineamientos para la implementación y gestión de infraestructura tecnológica.',
    categoria: 'Infraestructura',
    fechaPublicacion: '2022-12-05',
    tamano: '3.7 MB',
    descargas: 156,
    thumbnail: 'https://source.unsplash.com/random?infrastructure',
    pdfUrl: '#',
  },
];

// Categorías disponibles
const categorias = [
  'Todas',
  'Aplicaciones',
  'Seguridad',
  'Datos',
  'Integración',
  'Cloud',
  'Infraestructura',
];

function Documentos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');

  // Función para manejar la búsqueda
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Función para manejar el cambio de categoría
  const handleCategoriaChange = (event, newValue) => {
    setCategoriaSeleccionada(categorias[newValue]);
  };

  // Filtrar documentos según búsqueda y categoría
  const documentosFiltrados = documentos.filter((doc) => {
    const matchSearch = doc.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       doc.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategoria = categoriaSeleccionada === 'Todas' || doc.categoria === categoriaSeleccionada;
    return matchSearch && matchCategoria;
  });

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Documentos de Estándares
        </Typography>
        <Typography variant="h6" paragraph align="center" color="text.secondary">
          Accede a nuestra biblioteca de documentos de estándares de arquitectura
        </Typography>
        <Divider sx={{ mb: 4 }} />
      </Box>

      {/* Barra de búsqueda y filtros */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Buscar documentos..."
              value={searchTerm}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                value={categorias.indexOf(categoriaSeleccionada)}
                onChange={handleCategoriaChange}
                variant="scrollable"
                scrollButtons="auto"
                aria-label="categorías de documentos"
              >
                {categorias.map((categoria, index) => (
                  <Tab key={index} label={categoria} />
                ))}
              </Tabs>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Lista de documentos */}
      <Grid container spacing={3}>
        {documentosFiltrados.length > 0 ? (
          documentosFiltrados.map((documento) => (
            <Grid item xs={12} sm={6} md={4} key={documento.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box
                  sx={{
                    height: 200,
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <Box
                    component="img"
                    src={documento.thumbnail}
                    alt={documento.titulo}
                    className="pdf-thumbnail"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      bgcolor: 'primary.main',
                      color: 'white',
                      borderRadius: 1,
                      px: 1,
                      py: 0.5,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <PictureAsPdfIcon fontSize="small" sx={{ mr: 0.5 }} />
                    <Typography variant="caption">{documento.tamano}</Typography>
                  </Box>
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ mb: 1 }}>
                    <Chip
                      label={documento.categoria}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </Box>
                  <Typography gutterBottom variant="h6" component="h2">
                    {documento.titulo}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {documento.descripcion}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mt: 2,
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      Publicado: {documento.fechaPublicacion}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Descargas: {documento.descargas}
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
                  <Button
                    size="small"
                    startIcon={<VisibilityIcon />}
                    href={documento.pdfUrl}
                    target="_blank"
                  >
                    Ver
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<DownloadIcon />}
                    href={documento.pdfUrl}
                    download
                  >
                    Descargar
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary">
                No se encontraron documentos que coincidan con tu búsqueda.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Intenta con otros términos o selecciona otra categoría.
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Container>
  );
}

export default Documentos;