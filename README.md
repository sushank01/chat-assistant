# Flirty Reply Assistant

A small Next.js (App Router) app that takes a message + tone and generates a short, natural reply using the OpenAI API. Runs locally on `http://localhost:3000`.

## Tech stack
- Next.js 15 (App Router)
- React 19
- Built-in API routes (`/app/api/generate`)
- OpenAI Chat Completions API (called with `fetch`)

## File structure
```
flirty-reply-assistant/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.js        # POST endpoint that calls OpenAI
│   ├── globals.css
│   ├── layout.js
│   ├── page.js                 # Homepage UI
│   └── page.module.css
├── components/
│   ├── HistoryList.js          # Last 5 generated replies
│   └── ReplyCard.js            # Reply display + copy button
├── .env.local.example
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
└── README.md
```

## Setup (step by step)

1. **Move into the project folder**
   ```bash
   cd flirty-reply-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env.local`** in the project root (same folder as `package.json`):
   ```bash
   cp .env.local.example .env.local
   ```
   Then open `.env.local` and replace the placeholder with your real key:
   ```
   OPENAI_API_KEY=sk-...your-real-key...
   ```
   Get a key at https://platform.openai.com/api-keys.

4. **Run the dev server**
   ```bash
   npm run dev
   ```

5. Open **http://localhost:3000** in your browser.

## How to use
1. Paste the message you want to reply to in the textarea.
2. Pick a tone (Flirty / Funny / Romantic / Casual).
3. Click **Generate Reply**.
4. Copy the reply with the **Copy** button.
5. The last 5 generated replies are kept below for quick reference.

## API contract

`POST /api/generate`

Request body:
```json
{ "message": "Hey, what are you up to this weekend?", "tone": "Flirty" }
```

Response:
```json
{ "reply": "Depends - are you trying to be part of the plan?" }
```

Errors return `{ "error": "..." }` with an appropriate status code.

## Notes
- The model defaults to `gpt-4o-mini`. To override, set `OPENAI_MODEL` in `.env.local`.
- After editing `.env.local` you must restart the dev server (`Ctrl+C`, then `npm run dev`).
