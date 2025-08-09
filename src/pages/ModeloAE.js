import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

function ModeloAE() {
  // Definición de las capas del modelo de Arquitectura Empresarial
  const capasArquitectura = [
    {
      titulo: 'Arquitectura de Negocio',
      descripcion: 'Define los procesos de negocio, la estructura organizacional y los objetivos estratégicos.',
      elementos: [
        'Procesos de negocio',
        'Estructura organizacional',
        'Objetivos estratégicos',
        'Indicadores clave de rendimiento (KPIs)',
      ],
    },
    {
      titulo: 'Arquitectura de Datos',
      descripcion: 'Gestiona los activos de datos y los recursos de gestión de información de la organización.',
      elementos: [
        'Modelos de datos',
        'Gobierno de datos',
        'Calidad de datos',
        'Integración de datos',
      ],
    },
    {
      titulo: 'Arquitectura de Aplicaciones',
      descripcion: 'Define los sistemas de aplicación a implementar, sus interacciones y relaciones con los procesos de negocio.',
      elementos: [
        'Portafolio de aplicaciones',
        'Interfaces y APIs',
        'Interoperabilidad',
        'Ciclo de vida de aplicaciones',
      ],
    },
    {
      titulo: 'Arquitectura Tecnológica',
      descripcion: 'Describe la infraestructura de hardware, software y redes necesaria para soportar las aplicaciones.',
      elementos: [
        'Infraestructura de servidores',
        'Redes y comunicaciones',
        'Plataformas cloud',
        'Seguridad tecnológica',
      ],
    },
  ];

  // Principios de Arquitectura Empresarial
  const principios = [
    {
      titulo: 'Alineación Estratégica',
      descripcion: 'La arquitectura debe estar alineada con los objetivos estratégicos de la organización.',
    },
    {
      titulo: 'Estandarización',
      descripcion: 'Promover la estandarización de tecnologías, procesos y datos para reducir la complejidad y los costos.',
    },
    {
      titulo: 'Reutilización',
      descripcion: 'Fomentar la reutilización de componentes arquitectónicos para maximizar el retorno de inversión.',
    },
    {
      titulo: 'Seguridad por Diseño',
      descripcion: 'La seguridad debe ser considerada desde el inicio del diseño arquitectónico.',
    },
    {
      titulo: 'Escalabilidad',
      descripcion: 'La arquitectura debe ser capaz de crecer y adaptarse a las necesidades cambiantes del negocio.',
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* Sección de Introducción */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Modelo de Arquitectura Empresarial
        </Typography>
        <Typography variant="h6" paragraph align="center" color="text.secondary">
          Nuestro enfoque para alinear la tecnología con los objetivos de negocio
        </Typography>
        <Divider sx={{ mb: 4 }} />
        <Typography paragraph>
          La Arquitectura Empresarial (AE) es una práctica estratégica que conecta los objetivos de negocio
          con la infraestructura tecnológica a través de un conjunto integrado de estándares, políticas y modelos
          que describen el estado actual y futuro de la organización.
        </Typography>
        <Typography paragraph>
          Nuestro modelo de Arquitectura Empresarial se basa en marcos de referencia como TOGAF y Zachman,
          adaptados a las necesidades específicas de nuestra organización para proporcionar una visión
          holística que facilite la toma de decisiones estratégicas.
        </Typography>
      </Box>

      {/* Diagrama Visual del Modelo */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Estructura del Modelo
        </Typography>
        <Paper
          elevation={3}
          sx={{
            p: 3,
            backgroundColor: '#f5f5f5',
            borderRadius: 2,
          }}
        >
          <Grid container spacing={2}>
            {capasArquitectura.map((capa, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: index % 2 === 0 ? '#e3f2fd' : '#e8f5e9',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" component="h3" gutterBottom align="center">
                      {capa.titulo}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {capa.descripcion}
                    </Typography>
                    <List dense>
                      {capa.elementos.map((elemento, idx) => (
                        <ListItem key={idx}>
                          <ListItemIcon>
                            <CheckCircleOutlineIcon color="primary" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={elemento} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Box>

      {/* Principios de Arquitectura */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Principios de Arquitectura
        </Typography>
        <Typography paragraph>
          Nuestros principios de arquitectura guían todas las decisiones relacionadas con la tecnología
          y los sistemas de información en la organización.
        </Typography>
        <Grid container spacing={3}>
          {principios.map((principio, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {principio.titulo}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {principio.descripcion}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Beneficios */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Beneficios de Nuestro Modelo
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <List>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Alineación Estratégica"
                  secondary="Garantiza que las inversiones en TI estén alineadas con los objetivos estratégicos de la organización."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Reducción de Costos"
                  secondary="Optimiza los recursos tecnológicos y reduce la duplicación de esfuerzos y sistemas."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Mejora en la Toma de Decisiones"
                  secondary="Proporciona una visión holística que facilita decisiones informadas sobre tecnología."
                />
              </ListItem>
            </List>
          </Grid>
          <Grid item xs={12} md={6}>
            <List>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Agilidad Organizacional"
                  secondary="Permite a la organización adaptarse rápidamente a cambios en el entorno empresarial."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Gestión de Riesgos"
                  secondary="Identifica y mitiga riesgos tecnológicos antes de que afecten al negocio."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Innovación Controlada"
                  secondary="Facilita la innovación dentro de un marco estructurado que minimiza riesgos."
                />
              </ListItem>
            </List>
          </Grid>
        </Grid>
      </Box>

      {/* Metodología de Implementación */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Metodología de Implementación
        </Typography>
        <Typography paragraph>
          Nuestra metodología para implementar la Arquitectura Empresarial sigue un enfoque iterativo
          y adaptativo, que consta de las siguientes fases:
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ height: '100%', backgroundColor: '#e3f2fd' }}>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom align="center">
                  1. Visión
                </Typography>
                <Typography variant="body2">
                  Definición de objetivos, alcance y expectativas de la arquitectura empresarial.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ height: '100%', backgroundColor: '#e8f5e9' }}>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom align="center">
                  2. Análisis
                </Typography>
                <Typography variant="body2">
                  Evaluación del estado actual de la arquitectura y identificación de brechas.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ height: '100%', backgroundColor: '#fff8e1' }}>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom align="center">
                  3. Diseño
                </Typography>
                <Typography variant="body2">
                  Desarrollo de la arquitectura objetivo y planificación de la transición.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ height: '100%', backgroundColor: '#ffebee' }}>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom align="center">
                  4. Implementación
                </Typography>
                <Typography variant="body2">
                  Ejecución de proyectos para implementar la arquitectura objetivo.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ height: '100%', backgroundColor: '#e0f7fa' }}>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom align="center">
                  5. Gobierno
                </Typography>
                <Typography variant="body2">
                  Monitoreo, evaluación y mejora continua de la arquitectura empresarial.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default ModeloAE;