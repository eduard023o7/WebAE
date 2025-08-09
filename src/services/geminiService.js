import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiService {
  constructor(apiKey) {
    if (!apiKey) {
      throw new Error('API key is required');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async generateResponse(prompt, websiteContent) {
    try {
      // Crear un contexto con la información del sitio web
      const contextPrompt = `
        Eres un asistente virtual especializado en Arquitectura Empresarial de TI. 
        Tu función es ayudar a los usuarios a encontrar información sobre nuestro modelo de arquitectura, 
        documentos, gráficos y otros recursos disponibles en nuestro portal.
        
        Información disponible en el portal:
        ${websiteContent}
        
        Pregunta del usuario: ${prompt}
        
        Responde de manera concisa, profesional y útil. Si la pregunta está relacionada con el contenido 
        del portal, proporciona enlaces específicos o referencias a las secciones relevantes. 
        Si no conoces la respuesta o la pregunta está fuera del ámbito de la arquitectura empresarial, 
        indícalo amablemente y sugiere contactar al equipo de Arquitectura TI para más información.
      `;

      const result = await this.model.generateContent(contextPrompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error al generar respuesta con Gemini:', error);
      throw error;
    }
  }
}

export default GeminiService;