# ShapeShift Agentic Chat

## Getting started

- Run `bun install` to install packages across the monorepo
- Run `cp apps/agentic-server/.env.example apps/agentic-server/.env` and populate the required API keys:
  - `VENICE_API_KEY` - Required for LLM (Venice is the default provider)
  - `AI_PROVIDER=anthropic` and `ANTHROPIC_API_KEY` - Optional, use Anthropic instead of Venice
  - `BEBOP_API_KEY` - Required for Bebop swap quotes
  - `RELAY_API_KEY` - Server-side key for authenticated Relay quotes, including cross-chain swaps
  - `COINGECKO_API_KEY` - Required for price data
- Optionally set `VITE_ENABLE_ANALYTICS=true` in `apps/agentic-chat/.env.local` to enable Mixpanel analytics on local builds
- Run `bun dev` to run the client and server
- Go to `http://localhost:4200`

## Scripts

- `bun dev` - Run frontend and backend in development mode
- `bun dev:frontend` - Run only the frontend
- `bun dev:backend` - Run only the backend
- `bun run build` - Build the apps
- `bun lint` - Run linter
- `bun lint:fix` - Run linter with auto-fix
- `bun type-check` - Run TypeScript type checking
- `bun test` - Run tests
