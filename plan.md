# 🚀 Plan de Implementación: Chatbot WhatsApp (Baileys + Node.js)

Este documento detalla la hoja de ruta para la creación de un chatbot automatizado para **OPT NAC VISION**, utilizando la librería `@whiskeysockets/baileys` y siguiendo principios **SOLID** y arquitectura desacoplada en Node.js (ES Modules).

---

## 📂 1. Estructura del Proyecto (SOLID)

Siguiendo las reglas globales, el proyecto se organizará en capas:

- `src/domain/`: Entidades del negocio (Usuario, Mensaje, Flujo) y contratos de repositorios.
- `src/application/`: Casos de uso (Procesar mensaje entrante, Enviar respuesta).
- `src/infrastructure/`: Implementación técnica de WhatsApp (Baileys), persistencia y servicios externos.
- `src/interfaces/`: Controladores para manejar los eventos de Baileys.
- `src/main/`: Configuración, inyección de dependencias y punto de entrada.

---

## 🤖 2. Flujo Conversacional (OPT NAC VISION)

El chatbot reaccará a los mensajes entrantes con las siguientes respuestas estructuradas:

### 💬 Mensaje de Bienvenida (Menú Principal)
> 👋 ¡Hola! Optica Opt Nac Vision Bienvenido(a) a *OPTNAC VISION* 👓✨
> 
> Te atiende nuestro equipo especializado junto a la
> 👩⚕️ Dra. Yirleam Aguirre
> 
> Cuidamos tu salud visual con atención profesional y personalizada 👁️
> 
> 🔹 Monturas modernas para todos
> 🔹 Gafas con filtro de luz azul 💻
> 🔹 Gafas de sol ☀️
> 🔹 Monturas para niños, adultos y seguridad
> 
> 📍 Estamos en:
> Cra 9 #17-63, Bogotá Centro
> 
> 📲 Agenda tu examen visual con la Dra. Yirleam Aguirre
> 💬 Asesoría totalmente GRATIS
> 
> 👇 Cuéntanos qué estás buscando:
> 1️⃣ Lentes formulados
> 2️⃣ Gafas de sol
> 3️⃣ Monturas económicas
> 4️⃣ Examen visual
> 
> 👉 Responde con el número de tu interés

### 🛠️ Manejo de Opciones
1. **Lentes Formulados**: 
   - Preguntar por fórmula óptica.
   - Ofrecer examen visual si no la tiene.
2. **Gafas de Sol / Monturas Económicas**: 
   - Proporcionar detalles de ubicación y catálogo disponible.
3. **Examen Visual**: 
   - Coordinar con la Dra. Yirleam Aguirre.
   - Enviar dirección exacta: *Carrera 9 N.° 17-63, Centro Comercial Optical Center, piso 1, local 103, Bogotá centro*.

### ✨ Mensajes de Seguimiento y Post-Venta
Para clientes que han realizado una compra:
> Muchísimas gracias por tu mensaje 🥰
> Nos alegra muchísimo saber que quedaste feliz con tu producto. Lo hicimos con todo el cariño y dedicación... ¡Te esperamos de nuevo! ✨

---

## 🛠️ 3. Stack Tecnológico (Actualizado)
- **Lenguaje**: JavaScript (ES Modules).
- **Core**: `whatsapp-web.js` (Basado en Puppeteer).
- **IA**: Google Gemini (Directo vía `@google/generative-ai`).
- **Entorno**: Node.js v20+.
- **Herramientas**: `qrcode-terminal`.

---

## 📈 4. Fases de Desarrollo

### Fase 1: Configuración Base ✅
- [x] Inicializar `package.json` con `"type": "module"`.
- [x] Crear estructura de carpetas `src/`.

### Fase 2: Infraestructura (WhatsApp Web) ✅
- [x] Implementar `WhatsAppService` con `whatsapp-web.js`.
- [x] Manejo de eventos de autenticación (QR, Ready, Auth Failure).
- [x] Implementar `MessageController` en la capa de interfaces.

### Fase 3: Lógica de Dominio e IA ✅
- [x] Definir `MessageEntity`.
- [x] Crear `HandleMessageUseCase` con menú numérico (1-4).
- [x] Integrar **Gemini AI** como fallback para consultas abiertas.

### Fase 4: Despliegue y Pruebas 🚀
- [ ] Ejecución local con `npm run dev`.
- [ ] Escaneo de QR y validación del flujo.
