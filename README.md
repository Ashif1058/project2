# ⚽ World Cup 2026 ML Predictor

A React app that simulates all 104 matches of the 2026 FIFA World Cup using a team-strength model, and uses Claude to write an expert analysis of the result.

## Project structure

```
wc2026-predictor/
├── server/
│   └── index.js              # Express backend – holds the API key, calls Anthropic
├── src/
│   ├── api/getInsight.js     # Frontend → backend call for the AI analysis
│   ├── components/           # Reusable UI (Header, Tabs, ProbBar, MatchCard, EmptyState)
│   ├── data/                 # Groups, team strength ratings, key players, flags
│   ├── engine/               # Prediction + simulation logic
│   ├── tabs/                 # One file per tab (Model, Groups, Knockout, Final, Predict)
│   ├── App.jsx
│   └── main.jsx
├── .env.example              # Template for your API key
├── index.html
├── package.json
└── vite.config.js
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your env file and add your Anthropic API key:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` and replace `your-api-key-here`.
3. Run the app (starts the backend and the frontend together):
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173

## Why there's a backend

API keys put in frontend code (even through Vite's `VITE_` variables) end up in the browser where anyone can read them. The small Express server keeps the key on the server side; the React app just calls `/api/insight`.

`.env` is listed in `.gitignore`, so your key is never committed to GitHub.

## How the model works

- **Team strength:** each team has Overall, Attack, Defense, Form and FIFA rank scores (0–100).
- **Match probability:** a sigmoid over the weighted strength difference gives win/draw/loss chances.
- **Expected goals:** `xG = 1.35 × (attack / 75) × (75 / opponentDefense)`.
- **Tournament:** 12 groups → top 2 + 8 best third-placed teams → Round of 32 → Final.
