import React, { createContext, useState, useContext, useEffect } from 'react';

const CMSContext = createContext();

export const useCMS = () => useContext(CMSContext);

export const CMSProvider = ({ children }) => {
  // Estado para documentos
  const [documentos, setDocumentos] = useState([]);
  // Estado para gráficos
  const [graficos, setGraficos] = useState([]);
  // Estado para la API key de Gemini
  const [geminiApiKey, setGeminiApiKey] = useState('');
  // Estado para indicar si está cargando
  const [loading, setLoading] = useState(true);

  // Cargar datos iniciales desde localStorage
  useEffect(() => {
    const storedDocumentos = localStorage.getItem('documentos');
    const storedGraficos = localStorage.getItem('graficos');
    const storedApiKey = localStorage.getItem('geminiApiKey');

    // Cargar documentos de ejemplo si no hay datos guardados
    if (storedDocumentos) {
      setDocumentos(JSON.parse(storedDocumentos));
    } else {
      // Datos de ejemplo para los documentos
      const documentosIniciales = [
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
          tamano: '3.1 MB',
          descargas: 210,
          thumbnail: 'https://source.unsplash.com/random?data',
          pdfUrl: '#',
        },
        {
          id: 4,
          titulo: 'Guía de Integración de Sistemas',
          descripcion: 'Lineamientos para la integración efectiva de sistemas en el ecosistema empresarial.',
          categoria: 'Integración',
          fechaPublicacion: '2023-02-18',
          tamano: '1.5 MB',
          descargas: 87,
          thumbnail: 'https://source.unsplash.com/random?integration',
          pdfUrl: '#',
        },
        {
          id: 5,
          titulo: 'Framework de Gobierno de TI',
          descripcion: 'Marco de referencia para el gobierno efectivo de TI en la organización.',
          categoria: 'Gobierno',
          fechaPublicacion: '2023-01-25',
          tamano: '4.2 MB',
          descargas: 132,
          thumbnail: 'https://source.unsplash.com/random?governance',
          pdfUrl: '#',
        },
        {
          id: 6,
          titulo: 'Estándares de Infraestructura Cloud',
          descripcion: 'Guía de estándares para el diseño y operación de infraestructura en la nube.',
          categoria: 'Infraestructura',
          fechaPublicacion: '2022-12-10',
          tamano: '2.7 MB',
          descargas: 176,
          thumbnail: 'https://source.unsplash.com/random?cloud',
          pdfUrl: '#',
        },
      ];
      setDocumentos(documentosIniciales);
      localStorage.setItem('documentos', JSON.stringify(documentosIniciales));
    }

    // Cargar gráficos de ejemplo si no hay datos guardados
    if (storedGraficos) {
      setGraficos(JSON.parse(storedGraficos));
    } else {
      // Datos de ejemplo para los gráficos
      const graficosIniciales = [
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
          titulo: 'Arquitectura de Seguridad',
          descripcion: 'Diagrama que ilustra los componentes y capas de la arquitectura de seguridad.',
          categoria: 'Seguridad',
          imagen: 'https://source.unsplash.com/random?security',
        },
        {
          id: 6,
          titulo: 'Roadmap Tecnológico',
          descripcion: 'Visualización de la hoja de ruta tecnológica de la organización.',
          categoria: 'Estrategia',
          imagen: 'https://source.unsplash.com/random?roadmap',
        },
        {
          id: 7,
          titulo: 'Arquitectura de Microservicios',
          descripcion: 'Diagrama que muestra la arquitectura de microservicios implementada.',
          categoria: 'Aplicaciones',
          imagen: 'https://source.unsplash.com/random?microservices',
        },
        {
          id: 8,
          titulo: 'Modelo de Gobierno de Datos',
          descripcion: 'Representación del modelo de gobierno de datos de la organización.',
          categoria: 'Datos',
          imagen: 'https://source.unsplash.com/random?datagovernance',
        },
      ];
      setGraficos(graficosIniciales);
      localStorage.setItem('graficos', JSON.stringify(graficosIniciales));
    }

    // Cargar API key de Gemini si existe
    if (storedApiKey) {
      setGeminiApiKey(storedApiKey);
    }

    setLoading(false);
  }, []);

  // Funciones para gestionar documentos
  const addDocumento = (documento) => {
    const newDocumento = {
      ...documento,
      id: documentos.length > 0 ? Math.max(...documentos.map(d => d.id)) + 1 : 1,
      descargas: 0
    };
    const updatedDocumentos = [...documentos, newDocumento];
    setDocumentos(updatedDocumentos);
    localStorage.setItem('documentos', JSON.stringify(updatedDocumentos));
    return newDocumento;
  };

  const updateDocumento = (id, documentoActualizado) => {
    const updatedDocumentos = documentos.map(doc => 
      doc.id === id ? { ...doc, ...documentoActualizado } : doc
    );
    setDocumentos(updatedDocumentos);
    localStorage.setItem('documentos', JSON.stringify(updatedDocumentos));
  };

  const deleteDocumento = (id) => {
    const updatedDocumentos = documentos.filter(doc => doc.id !== id);
    setDocumentos(updatedDocumentos);
    localStorage.setItem('documentos', JSON.stringify(updatedDocumentos));
  };

  // Funciones para gestionar gráficos
  const addGrafico = (grafico) => {
    const newGrafico = {
      ...grafico,
      id: graficos.length > 0 ? Math.max(...graficos.map(g => g.id)) + 1 : 1
    };
    const updatedGraficos = [...graficos, newGrafico];
    setGraficos(updatedGraficos);
    localStorage.setItem('graficos', JSON.stringify(updatedGraficos));
    return newGrafico;
  };

  const updateGrafico = (id, graficoActualizado) => {
    const updatedGraficos = graficos.map(graf => 
      graf.id === id ? { ...graf, ...graficoActualizado } : graf
    );
    setGraficos(updatedGraficos);
    localStorage.setItem('graficos', JSON.stringify(updatedGraficos));
  };

  const deleteGrafico = (id) => {
    const updatedGraficos = graficos.filter(graf => graf.id !== id);
    setGraficos(updatedGraficos);
    localStorage.setItem('graficos', JSON.stringify(updatedGraficos));
  };

  // Función para actualizar la API key de Gemini
  const updateGeminiApiKey = (apiKey) => {
    setGeminiApiKey(apiKey);
    localStorage.setItem('geminiApiKey', apiKey);
  };

  const value = {
    documentos,
    graficos,
    geminiApiKey,
    loading,
    addDocumento,
    updateDocumento,
    deleteDocumento,
    addGrafico,
    updateGrafico,
    deleteGrafico,
    updateGeminiApiKey
  };

  return <CMSContext.Provider value={value}>{children}</CMSContext.Provider>;
};