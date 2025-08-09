import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  CircularProgress,
  Fab,
  Collapse,
  Divider,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';
import ReactMarkdown from 'react-markdown';
import { useCMS } from '../context/CMSContext';
import GeminiService from '../services/geminiService';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const { documentos, graficos, geminiApiKey } = useCMS();

  // Función para generar el contenido del sitio web para el contexto del chatbot
  const generateWebsiteContent = () => {
    let content = 'Modelo de Arquitectura Empresarial:\n';
    content += 'Nuestro modelo de arquitectura empresarial consta de cuatro capas principales: Arquitectura de Negocio, Arquitectura de Datos, Arquitectura de Aplicaciones y Arquitectura Tecnológica.\n\n';
    
    content += 'Documentos disponibles:\n';
    documentos.forEach(doc => {
      content += `- ${doc.titulo}: ${doc.descripcion} (Categoría: ${doc.categoria})\n`;
    });
    content += '\n';
    
    content += 'Gráficos disponibles:\n';
    graficos.forEach(graf => {
      content += `- ${graf.titulo}: ${graf.descripcion} (Categoría: ${graf.categoria})\n`;
    });
    
    return content;
  };

  // Scroll al último mensaje cuando se añade uno nuevo
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Manejar el envío de mensajes
  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    // Verificar si hay una API key configurada
    if (!geminiApiKey) {
      setError('No se ha configurado la API key de Gemini. Por favor, contacte al administrador.');
      return;
    }

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const geminiService = new GeminiService(geminiApiKey);
      const websiteContent = generateWebsiteContent();
      const response = await geminiService.generateResponse(input, websiteContent);
      
      const botMessage = { text: response, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.error('Error al enviar mensaje:', err);
      setError('Lo siento, ha ocurrido un error al procesar tu mensaje. Por favor, intenta de nuevo más tarde.');
    } finally {
      setIsLoading(false);
    }
  };

  // Manejar la tecla Enter para enviar mensajes
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Renderizar mensajes con formato Markdown
  const renderMessage = (message) => {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
          mb: 2,
        }}
      >
        <Paper
          elevation={1}
          sx={{
            p: 2,
            maxWidth: '80%',
            backgroundColor: message.sender === 'user' ? 'primary.light' : 'grey.100',
            color: message.sender === 'user' ? 'white' : 'text.primary',
            borderRadius: message.sender === 'user' 
              ? '20px 20px 5px 20px' 
              : '20px 20px 20px 5px',
          }}
        >
          {message.sender === 'bot' ? (
            <ReactMarkdown>{message.text}</ReactMarkdown>
          ) : (
            <Typography>{message.text}</Typography>
          )}
        </Paper>
      </Box>
    );
  };

  return (
    <>
      {/* Botón flotante para abrir/cerrar el chatbot */}
      <Fab
        color="primary"
        aria-label="chat"
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1000,
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </Fab>

      {/* Ventana del chatbot */}
      <Collapse in={isOpen} timeout="auto">
        <Paper
          elevation={3}
          sx={{
            position: 'fixed',
            bottom: 80,
            right: 20,
            width: { xs: '90%', sm: 400 },
            height: 500,
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: 2,
          }}
        >
          {/* Cabecera del chatbot */}
          <Box
            sx={{
              p: 2,
              backgroundColor: 'primary.main',
              color: 'white',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography variant="h6">Asistente de Arquitectura TI</Typography>
            <IconButton size="small" color="inherit" onClick={() => setIsOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider />

          {/* Área de mensajes */}
          <Box
            sx={{
              p: 2,
              flexGrow: 1,
              overflowY: 'auto',
              backgroundColor: 'grey.50',
            }}
          >
            {messages.length === 0 ? (
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                <ChatIcon sx={{ fontSize: 60, mb: 2, color: 'primary.light' }} />
                <Typography variant="body1" gutterBottom>
                  ¡Hola! Soy tu asistente virtual de Arquitectura TI.
                </Typography>
                <Typography variant="body2">
                  Puedes preguntarme sobre nuestro modelo de arquitectura, documentos disponibles o cualquier otra duda relacionada.
                </Typography>
              </Box>
            ) : (
              messages.map((message, index) => (
                <Box key={index}>{renderMessage(message)}</Box>
              ))
            )}

            {error && (
              <Box
                sx={{
                  p: 2,
                  mb: 2,
                  backgroundColor: 'error.light',
                  color: 'error.contrastText',
                  borderRadius: 1,
                }}
              >
                <Typography variant="body2">{error}</Typography>
              </Box>
            )}

            {isLoading && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  my: 2,
                }}
              >
                <CircularProgress size={24} />
              </Box>
            )}

            <div ref={messagesEndRef} />
          </Box>

          <Divider />

          {/* Área de entrada de texto */}
          <Box
            sx={{
              p: 2,
              backgroundColor: 'background.paper',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <TextField
              fullWidth
              placeholder="Escribe tu pregunta..."
              variant="outlined"
              size="small"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading || !geminiApiKey}
              sx={{ mr: 1 }}
            />
            <IconButton
              color="primary"
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading || !geminiApiKey}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Paper>
      </Collapse>
    </>
  );
};

export default Chatbot;