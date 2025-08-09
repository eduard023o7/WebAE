import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Tabs,
  Tab,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';

// Datos de ejemplo para los gráficos
const graficos = [
  {
    id: 1,
    titulo: 'Modelo de Arquitectura Empresarial',
    descripcion: 'Diagrama que muestra las capas y componentes del modelo de arquitectura empresarial.',
    categoria: 'Modelos',
    imagen: 'https://source.unsplash.com/random?architecture',
  },
  {
    id: 2,
    titulo: 'Mapa de Aplicaciones',
    descripcion: 'Visualización del ecosistema de aplicaciones de la organización y sus interrelaciones.',
    categoria: 'Aplicaciones',
    imagen: 'https://source.unsplash.com/random?applications',
  },
  {
    id: 3,
    titulo: 'Arquitectura de Integración',
    descripcion: 'Diagrama que muestra la arquitectura de integración entre sistemas y aplicaciones.',
    categoria: 'Integración',
    imagen: 'https://source.unsplash.com/random?integration',
  },
  {
    id: 4,
    titulo: 'Modelo de Datos Corporativo',
    descripcion: 'Representación visual del modelo de datos corporativo y sus entidades principales.',
    categoria: 'Datos',
    imagen: 'https://source.unsplash.com/random?data',
  },
  {
    id: 5,
    titulo: 'Arquitectura de Infraestructura Cloud',
    descripcion: 'Diagrama de la arquitectura de infraestructura en la nube de la organización.',
    categoria: 'Infraestructura',
    imagen: 'https://source.unsplash.com/random?cloud',
  },
  {
    id: 6,
    titulo: 'Roadmap Tecnológico',
    descripcion: 'Hoja de ruta que muestra la evolución planificada de la arquitectura tecnológica.',
    categoria: 'Estrategia',
    imagen: 'https://source.unsplash.com/random?roadmap',
  },
  {
    id: 7,
    titulo: 'Arquitectura de Seguridad',
    descripcion: 'Diagrama que ilustra los componentes y capas de la arquitectura de seguridad.',
    categoria: 'Seguridad',
    imagen: 'https://source.unsplash.com/random?security',
  },
  {
    id: 8,
    titulo: 'Flujo de Procesos de Negocio',
    descripcion: 'Visualización de los principales procesos de negocio y su relación con los sistemas.',
    categoria: 'Procesos',
    imagen: 'https://source.unsplash.com/random?process',
  },
];

// Categorías disponibles
const categorias = [
  'Todas',
  'Modelos',
  'Aplicaciones',
  'Integración',
  'Datos',
  'Infraestructura',
  'Estrategia',
  'Seguridad',
  'Procesos',
];

function Graficos() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');
  const [graficoSeleccionado, setGraficoSeleccionado] = useState(null);
  const [dialogoAbierto, setDialogoAbierto] = useState(false);

  // Función para manejar el cambio de categoría
  const handleCategoriaChange = (event, newValue) => {
    setCategoriaSeleccionada(categorias[newValue]);
  };

  // Función para abrir el diálogo con el gráfico ampliado
  const handleAbrirDialogo = (grafico) => {
    setGraficoSeleccionado(grafico);
    setDialogoAbierto(true);
  };

  // Función para cerrar el diálogo
  const handleCerrarDialogo = () => {
    setDialogoAbierto(false);
  };

  // Filtrar gráficos según categoría seleccionada
  const graficosFiltrados = graficos.filter((grafico) => {
    return categoriaSeleccionada === 'Todas' || grafico.categoria === categoriaSeleccionada;
  });

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Gráficos y Diagramas
        </Typography>
        <Typography variant="h6" paragraph align="center" color="text.secondary">
          Visualiza nuestra arquitectura a través de gráficos y diagramas
        </Typography>
        <Divider sx={{ mb: 4 }} />
      </Box>

      {/* Filtros por categoría */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={categorias.indexOf(categoriaSeleccionada)}
            onChange={handleCategoriaChange}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="categorías de gráficos"
          >
            {categorias.map((categoria, index) => (
              <Tab key={index} label={categoria} />
            ))}
          </Tabs>
        </Box>
      </Box>

      {/* Galería de gráficos */}
      <Grid container spacing={3}>
        {graficosFiltrados.length > 0 ? (
          graficosFiltrados.map((grafico) => (
            <Grid item xs={12} sm={6} md={4} key={grafico.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 6,
                  },
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={grafico.imagen}
                    alt={grafico.titulo}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'rgba(0, 0, 0, 0.5)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      '&:hover': {
                        opacity: 1,
                      },
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      startIcon={<ZoomInIcon />}
                      onClick={() => handleAbrirDialogo(grafico)}
                    >
                      Ampliar
                    </Button>
                  </Box>
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" component="h2">
                    {grafico.titulo}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {grafico.descripcion}
                  </Typography>
                  <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 1 }}>
                    Categoría: {grafico.categoria}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary">
                No se encontraron gráficos en esta categoría.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Selecciona otra categoría para ver más gráficos.
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>

      {/* Diálogo para mostrar gráfico ampliado */}
      <Dialog
        open={dialogoAbierto}
        onClose={handleCerrarDialogo}
        maxWidth="lg"
        fullWidth
      >
        {graficoSeleccionado && (
          <>
            <DialogTitle>
              {graficoSeleccionado.titulo}
              <IconButton
                aria-label="cerrar"
                onClick={handleCerrarDialogo}
                sx={{
                  position: 'absolute',
                  right: 8,
                  top: 8,
                }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 2 }}>
                <img
                  src={graficoSeleccionado.imagen}
                  alt={graficoSeleccionado.titulo}
                  style={{ width: '100%', borderRadius: '4px' }}
                />
              </Box>
              <Typography variant="body1" paragraph>
                {graficoSeleccionado.descripcion}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Categoría: {graficoSeleccionado.categoria}
              </Typography>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Container>
  );
}

export default Graficos;