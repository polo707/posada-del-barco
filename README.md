# Posada del Barco · La Pedrera, Rocha

Web pública con experiencia cinemática, consulta de estadía por WhatsApp y sección de eventos.

- Next.js 15 (App Router) + TypeScript, sin Tailwind. Estilos en `src/app/globals.css` y `src/app/styles/` sobre tokens (`tokens.css`, `theme.css`).
- Textos ES / EN / PT en `src/i18n/dict.ts`.
- **WhatsApp, teléfono, email y mapa**: `src/config/site.ts`.
- **Habitaciones y tarifas de referencia**: `src/lib/store.ts`.

```bash
npm install
npm run dev
npm run build
```
