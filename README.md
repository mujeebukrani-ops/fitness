# Daily Pulse Fitness
1. `npm install`
2. Copy `.env.example` to `.env.local` and set `GROQ_API_KEY` (get one at console.groq.com).
3. `npm run dev`

Chatbot: `app/Chatbot.js` (UI) + `app/api/chat/route.js` (server, model `openai/gpt-oss-120b`). The key stays server-side.
