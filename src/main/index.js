import 'dotenv/config';
import { WhatsAppService } from '../infrastructure/services/WhatsAppService.js';
import { GeminiService } from '../infrastructure/services/GeminiService.js';
import { HandleMessageUseCase } from '../application/use-cases/HandleMessageUseCase.js';
import { MessageController } from '../interfaces/controllers/MessageController.js';

class Server {
  static async start() {
    console.log('🚀 Iniciando OptNac Vision Chatbot con Gemini AI...');

    const geminiApiKey = process.env.GEMINI_API_KEY;

    // Inyección de dependencias
    const whatsAppService = new WhatsAppService();
    const geminiService = geminiApiKey ? new GeminiService(geminiApiKey) : null;
    const handleMessageUseCase = new HandleMessageUseCase(geminiService);
    const messageController = new MessageController(whatsAppService, handleMessageUseCase);

    // Conectar WhatsApp
    const sock = await whatsAppService.connect();

    // Inicializar controlador con el socket abierto
    await messageController.init(whatsAppService);
  }
}

Server.start();
