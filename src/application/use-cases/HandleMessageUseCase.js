import { Message } from '../../domain/entities/Message.js';

export class HandleMessageUseCase {
  constructor(aiService) {
    this.aiService = aiService;
    this.userState = new Map(); // Para rastrear sub-menús sencillos
  }

  async execute(message) {
    const { body, from, isGroup } = message;
    if (isGroup) return null;

    const text = body.toLowerCase().trim();
    const state = this.userState.get(from) || "MAIN";

    // Global reset
    if (["hola", "menu", "regresar", "inicio"].includes(text)) {
      this.userState.set(from, "MAIN");
      return this.getMainMenuResponse();
    }

    // --- FLUJO: MAIN MENU ---
    if (state === "MAIN") {
      switch (text) {
        case "1":
          this.userState.set(from, "LENTES");
          return this.getLentesSubMenu();
        case "2":
          return this.getGafasSolResponse();
        case "3":
          this.userState.set(from, "ECONO");
          return this.getEconoSubMenu();
        case "4":
          return this.getGafasComputadorResponse();
        case "5":
          return this.getMonturasSeguridadResponse();
        case "6":
          this.userState.set(from, "WAITING_NAME");
          return { text: "🗓️ *Agendamiento de Cita*\n\nPor favor, escribe tu *Nombre Completo* para buscar un espacio disponible con la Dra. Yirleam Aguirre." };
        case "7":
          return this.getGafasNinosResponse();
      }
    }

    // --- FLUJO: AGENDAMIENTO ---
    if (state === "WAITING_NAME") {
      return this.getExamenVisualConfirmation(body, from);
    }

    // --- FLUJO: LENTES FORMULADOS ---
    if (state === "LENTES") {
      if (text === "a") return this.getLentesHombre(from);
      if (text === "b") return this.getLentesMujer(from);
    }

    // --- FLUJO: ECONÓMICAS ---
    if (state === "ECONO") {
      if (text === "a") return this.getEcono120(from);
      if (text === "b") return this.getEcono2en1(from);
    }

    // Fallback con Gemini
    if (this.aiService) {
      const aiText = await this.aiService.generateResponse(body);
      return { text: aiText };
    }

    return this.getMainMenuResponse();
  }

  getMainMenuResponse() {
    return {
      text: `👋 ¡Hola! Bienvenido(a) a *OPTNAC VISION* 👓✨\n\nCuidamos tu salud visual con atención profesional junto a la 👩⚕️ Dra. Yirleam Aguirre.\n\n👇 *Elige una opción:* \n1️⃣ Lentes formulados (Hombre/Mujer)\n2️⃣ Gafas de sol ☀️\n3️⃣ Monturas económicas (Desde $120k / 2 en 1)\n4️⃣ Gafas para computador 💻\n5️⃣ Monturas de seguridad 🛡️\n6️⃣ Examen visual 🔎\n7️⃣ Gafas para niños 👧👦\n\n📍 Cra 9 #17-63, Bogotá Centro`,
      imagePath: 'Bienvenida.jpeg'
    };
  }

  getLentesSubMenu() {
    return {
      text: `👓 *Lentes Formulados*\nPor favor selecciona:\n🇦 Para Hombre\n🇧 Para Mujer\n\n(O escribe *regresar*)`,
      imagePath: 'gafasparahobre.jpeg'
    };
  }

  getLentesHombre(from) {
    this.userState.set(from, "MAIN");
    return {
      text: `🧔 *Monturas para Hombre*\nDiseños modernos y resistentes.\n\nEscribe *INICIO* para ver otras opciones.`,
      imagePath: 'gafasparahobre.jpeg'
    };
  }

  getLentesMujer(from) {
    this.userState.set(from, "MAIN");
    return {
      text: `👩 *Monturas para Mujer*\nElegancia y tendencia en cada diseño. Contamos con monturas livianas y en diversos colores.\n\nEscribe *INICIO* para ver otras opciones.`,
      imagePath: 'Gafasparamujer.jpeg'
    };
  }

  getGafasSolResponse() {
    return {
      text: `☀️ *Gafas de Sol*\n\n¡Protege tus ojos con estilo! Tenemos colección 2024 con filtro UV400. 😎`,
      imagePath: 'Gafasdesol.jpeg'
    };
  }

  getEconoSubMenu() {
    return {
      text: `💰 *Línea Económica*\nSelecciona una opción:\n🇦 Monturas desde $120.000\n🇧 Ofertas en Monturas 2 en 1\n\n(O escribe *regresar*)`,
      imagePath: 'desde120000.jpeg'
    };
  }

  getEcono120(from) {
    this.userState.set(from, "MAIN");
    return {
      text: `💵 *Monturas desde $120.000*\nCalidad al mejor precio para cuidar tu bolsillo. Incluye estuche y paño.\n\nEscribe *INICIO* para el menú.`,
      imagePath: 'desde120000.jpeg'
    };
  }

  getEcono2en1(from) {
    this.userState.set(from, "MAIN");
    return {
      text: `👓➕☀️ *Gafas 2 en 1*\nMonturas ópticas con Clip-on magnético de sol. ¡Versatilidad total!\n\nEscribe *INICIO* para el menú.`,
      imagePath: '2en1.jpeg'
    };
  }

  getGafasComputadorResponse() {
    return {
      text: `💻 *Gafas para Computador*\nBloquean la luz azul dañina de pantallas. Ideales para office y gaming.`,
      imagePath: 'GAFASPARACOMPUTADOR.jpeg'
    };
  }

  getMonturasSeguridadResponse() {
    return {
      text: `🛡️ *Monturas de Seguridad*\nCertificadas para entornos industriales. Protege tu vista en el trabajo.`,
      imagePath: 'monturas de seguridad.jpeg'
    };
  }

  getExamenVisualConfirmation(name, from) {
    this.userState.set(from, "MAIN");
    // Simulamos una fecha (podría ser dinámica)
    return {
      text: `✅ *¡Agendamiento exitoso, ${name}!* 🥳✨\n\nTu cita con la Dra. Yirleam Aguirre ha sido programada para:\n📅 *Lunes 14 de Abril*\n🕙 *9:30 AM*\n\n📍 Cra 9 #17-63, piso 1, local 103 (CC Optical Center).\n\n⚠️ Por favor llega 10 minutos antes. ¡Te esperamos!`,
    };
  }

  getGafasNinosResponse() {
    return {
      text: `👧👦 *Gafas para Niños*\nMonturas flexibles y resistentes a golpes, perfectas para los peques. ✨`,
      imagePath: 'Gafasparaniñou niñña.jpeg'
    };
  }
}
