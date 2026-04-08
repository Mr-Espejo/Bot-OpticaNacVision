import { GoogleGenerativeAI } from "@google/generative-ai";
import { ChatAIService } from "../../domain/repositories/AIService.js";

export class GeminiService extends ChatAIService {
  constructor(apiKey) {
    super();
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    this.systemPrompt = `Eres el asistente virtual de la óptica OPT NAC VISION en Bogotá.
    Tu objetivo es ayudar a los clientes con sus dudas sobre lentes, monturas y exámenes visuales.
    Sé amable, profesional y usa emojis.
    Si te preguntan por precios, diles que varían según la fórmula y los invitamos al local.
    Ubicación: Carrera 9 N.° 17-63, Centro Comercial Optical Center, local 103, Bogotá.
    Dra: Yirleam Aguirre.`;
  }

  async generateResponse(userMessage) {
    try {
      const prompt = `${this.systemPrompt}\n\nCliente: ${userMessage}\nAsistente:`;
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error("Error in Gemini service:", error);
      return "Lo siento, tuve un problema al procesar tu mensaje. ¿Te gustaría agendar una cita directamente?";
    }
  }
}
