export class MessageController {
  constructor(whatsAppService, handleMessageUseCase) {
    this.whatsAppService = whatsAppService;
    this.handleMessageUseCase = handleMessageUseCase;
  }

  async init(whatsAppService) {
    this.whatsAppService.onMessage(async (message) => {
      const response = await this.handleMessageUseCase.execute(message);
      if (response) {
        const { text, imagePath } = response;
        await this.whatsAppService.sendMessage(message.from, text, imagePath);
      }
    });
  }
}
