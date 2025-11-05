# AI Design for Trust — Chatbot Demo

Small React + TypeScript demo app showcasing an AI chatbot with different response strategies (Aligned, Opposed, Neutral, Deliberative, Abstaining).

Use this README to set up, run, build, and deploy the project.

## Contents

- `index.html` — app entry
- `src/` — React + TypeScript source code
  - `App.tsx` — main app UI and example usage (chat UI)
  - `main.tsx` — app bootstrap
  - `components/` — UI components and design system code
- `styles/` — global CSS
- `tsconfig.json` — TypeScript config
- `package.json` — npm scripts and dependencies (check for exact scripts in your local copy)

> Note: I assume a standard Vite + React + TypeScript setup.

## Project notes

- The chat logic and example responses live in `src/App.tsx`. The UI uses components under `src/components` (see `ChatMessage.tsx` and UI primitives under `components/ui/`).
- If you plan to wire a real model (API), add a new service module (e.g., `src/services/api.ts`) and call it from `App.tsx` instead of using the `exampleResponses` object.
- Consider storing environment variables in `.env` (Vite uses `VITE_` prefixed variables) for API keys and endpoints. Do NOT commit secrets.

Example `.env` (do NOT commit):

```
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_api_key_here
```

## Prerequisites

- Node.js (LTS recommended, e.g., 18.x or 20.x)
- npm (comes with Node.js) or yarn/pnpm if you prefer — commands below use `npm`

To check your environment:

```bash
node -v
npm -v
```

## Install dependencies

Run from the project root:

```bash
npm install
```

## Run development server

Start the dev server:

```bash
npm run dev
```

Afterwards open the URL printed in the terminal (likely http://localhost:5173 for Vite).

While developing you can:

- Edit `src/App.tsx` to change the main chat UI and example responses
- Add or update components in `src/components/`
- Update CSS in `styles/globals.css`

Keyboard tips in the demo UI (from `App.tsx`):

- Press Enter to send a message
- Press Shift+Enter to insert a newline

## Build for production

Create an optimized production build:

```bash
npm run build
```

This will output static assets into the `dist/` folder. You can serve the `dist/` contents with any static server or use `npm run preview` to preview the built site locally.

```bash
npm run preview
# then open the printed URL (commonly http://localhost:5173 or http://localhost:4173 depending on config)
```

## Deployment

Not configured yet. Sorry!


## Troubleshooting

- "Port already in use" — stop the process using the port or run the dev server on a different port: `npm run dev -- --port 5174` (Vite supports `--port`).
- "Cannot find module" — run `npm install` again and verify `node_modules/` exists.
- TypeScript errors — run `npm run typecheck` (or `npx tsc --noEmit`) and fix the errors shown.

If a command fails, copy the terminal output and check `package.json` scripts and Node version.

## Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feat/my-change`
3. Make changes and run `npm run dev` locally to test
4. Commit and open a pull request

Add tests for new features and keep changes small and focused.

## License

Under the MIT License.  
© 2025 Julia Zdzilowska. No rights reserved, be decent.

