import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Paper,
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import BarChartIcon from '@mui/icons-material/BarChart';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import ArchitectureIcon from '@mui/icons-material/Architecture';

function Home() {
  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Paper
        sx={{
          position: 'relative',
          backgroundColor: 'grey.800',
          color: '#fff',
          mb: 4,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundImage: 'url(https://source.unsplash.com/random?architecture)',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            left: 0,
            backgroundColor: 'rgba(0,0,0,.6)',
          }}
        />
        <Grid container>
          <Grid item md={6}>
            <Box
              sx={{
                position: 'relative',
                p: { xs: 3, md: 6 },
                pr: { md: 0 },
              }}
            >
              <Typography component="h1" variant="h3" color="inherit" gutterBottom>
                Portal de Arquitectura Empresarial TI
              </Typography>
              <Typography variant="h5" color="inherit" paragraph>
                Descubre nuestro modelo de Arquitectura Empresarial, accede a documentos de estándares
                y mantente al día con las últimas novedades en arquitectura tecnológica.
              </Typography>
              <Button
                variant="contained"
                component={RouterLink}
                to="/modelo-ae"
                sx={{ mt: 2 }}
              >
                Explorar Modelo AE
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Features Section */}
      <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
        Recursos Disponibles
      </Typography>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <ArchitectureIcon sx={{ fontSize: 60, color: 'primary.main' }} />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography gutterBottom variant="h5" component="h2" align="center">
                Modelo AE
              </Typography>
              <Typography align="center">
                Conoce nuestro modelo de Arquitectura Empresarial y cómo se aplica en la organización.
              </Typography>
            </CardContent>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <Button
                size="small"
                color="primary"
                component={RouterLink}
                to="/modelo-ae"
              >
                Ver más
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <DescriptionIcon sx={{ fontSize: 60, color: 'primary.main' }} />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography gutterBottom variant="h5" component="h2" align="center">
                Documentos
              </Typography>
              <Typography align="center">
                Accede a nuestra biblioteca de documentos de estándares de arquitectura descargables en PDF.
              </Typography>
            </CardContent>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <Button
                size="small"
                color="primary"
                component={RouterLink}
                to="/documentos"
              >
                Ver más
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <BarChartIcon sx={{ fontSize: 60, color: 'primary.main' }} />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography gutterBottom variant="h5" component="h2" align="center">
                Gráficos
              </Typography>
              <Typography align="center">
                Visualiza gráficos y diagramas que explican nuestra arquitectura tecnológica.
              </Typography>
            </CardContent>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <Button
                size="small"
                color="primary"
                component={RouterLink}
                to="/graficos"
              >
                Ver más
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <MailOutlineIcon sx={{ fontSize: 60, color: 'primary.main' }} />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography gutterBottom variant="h5" component="h2" align="center">
                Newsletter
              </Typography>
              <Typography align="center">
                Suscríbete a nuestro newsletter para recibir actualizaciones sobre arquitectura TI.
              </Typography>
            </CardContent>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <Button
                size="small"
                color="primary"
                component={RouterLink}
                to="/newsletter"
              >
                Suscribirse
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* About Section */}
      <Box sx={{ my: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
          Sobre Nosotros
        </Typography>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography paragraph>
              El área de Arquitectura TI es responsable de definir y mantener la arquitectura tecnológica
              de la organización, asegurando que los sistemas y tecnologías estén alineados con los
              objetivos estratégicos del negocio.
            </Typography>
            <Typography paragraph>
              Nuestro equipo trabaja en estrecha colaboración con todas las áreas de la empresa para
              proporcionar soluciones arquitectónicas que permitan la innovación, la eficiencia y la
              escalabilidad de los sistemas de información.
            </Typography>
            <Typography>
              A través de este portal, compartimos nuestro conocimiento, estándares y mejores prácticas
              para fomentar una cultura de excelencia en arquitectura tecnológica.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://source.unsplash.com/random?technology"
              alt="Equipo de Arquitectura TI"
              sx={{
                width: '100%',
                borderRadius: 2,
                boxShadow: 3,
              }}
            />
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default Home;