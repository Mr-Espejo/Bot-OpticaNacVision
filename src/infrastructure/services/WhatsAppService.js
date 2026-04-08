import pkg from 'whatsapp-web.js';
const { Client, LocalAuth, MessageMedia } = pkg;
import qrcode from 'qrcode-terminal';
import pino from 'pino';
import path from 'path';

export class WhatsAppService {
  constructor() {
    this.client = null;
    this.logger = pino({ level: 'info' });
  }

  async connect() {
    console.log('⚡ Iniciando WhatsApp Web (Puppeteer)...');
    
    this.client = new Client({
      authStrategy: new LocalAuth({
        clientId: "optnac-vision"
      }),
      webVersionCache: {
        type: "remote",
        remotePath: "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html",
      },
      puppeteer: {
        headless: true,
        ignoreHTTPSErrors: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--disable-gpu',
          '--disable-extensions'
        ],
      }
    });

    this.client.on('qr', (qr) => {
      console.log('✅ CÓDIGO QR GENERADO. ESCANÉALO AHORA:');
      qrcode.generate(qr, { small: true });
    });

    this.client.on('ready', () => {
      console.log('✅ Cliente listo! Bot conectado correctamente.');
    });

    this.client.on('auth_failure', (msg) => {
      console.error('❌ Error de autenticación:', msg);
    });

    this.client.on('disconnected', (reason) => {
      console.log('❌ Cliente desconectado:', reason);
    });

    await this.client.initialize();
    
    return this.client;
  }

  async sendMessage(to, text, mediaPath = null) {
    if (!this.client) throw new Error('WhatsApp service not initialized');
    
    if (mediaPath) {
      try {
        const fullPath = path.resolve(mediaPath);
        const media = MessageMedia.fromFilePath(fullPath);
        await this.client.sendMessage(to, media, { caption: text });
      } catch (error) {
        console.error(`Error sending media from ${mediaPath}:`, error);
        await this.client.sendMessage(to, text);
      }
    } else {
      await this.client.sendMessage(to, text);
    }
  }

  onMessage(callback) {
    this.client.on('message', async (msg) => {
      // Ignorar mensajes de grupos si se desea
      const chat = await msg.getChat();
      const isGroup = chat.isGroup;
      
      callback({
        body: msg.body,
        from: msg.from,
        isGroup: isGroup
      });
    });
  }
}
