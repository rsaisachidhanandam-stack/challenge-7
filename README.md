# AI Chatbot

## What I Built

A minimal AI chatbot with a Node.js Express backend and a vanilla JS frontend. The user types in the browser; the frontend sends the full conversation to `POST /chat`; the server calls OpenRouter with the API key from environment variables and returns the assistant reply. Conversation context is preserved by resending the entire `messages` array on each turn.

## API and Model

**API:** OpenRouter  
**Model:** `openai/gpt-4o-mini`

**Why backend only:** If the API key were embedded in frontend JavaScript, anyone could open DevTools (Sources or Network), view the bundled code or requests, and copy the key to use or abuse your account and quota. The backend keeps the key in `.env` on the server; the browser never receives it.

**Fallback provider:** Google Gemini API (e.g. free tier in Google AI Studio). To switch: (1) change the request URL from OpenRouter’s chat completions endpoint to Gemini’s OpenAI-compatible base URL (for example `https://generativelanguage.googleapis.com/v1beta/openai/`), and (2) change the `model` string to a Gemini model id such as `gemini-1.5-flash`, using `GEMINI_API_KEY` in the `Authorization` or provider-specific header as documented by Google.

## Live Deployment

**Frontend:** _Add your Netlify or Vercel URL after deploy_  
**Backend:** _Add your Render URL after deploy_

Update `CHAT_URL` in `frontend/index.html` to `https://<your-render-service>.onrender.com/chat` before deploying the static frontend.

## Run locally

1. Copy `backend/.env.example` to `backend/.env` and set `OPENROUTER_API_KEY`.
2. `cd backend && npm install && npm start`
3. Open `frontend/index.html` in the browser (e.g. Live Server) or serve the `frontend` folder.

## Repository layout

- `backend/server.js` — Express app and `/chat` route  
- `frontend/index.html` — Chat UI; only talks to your backend  
