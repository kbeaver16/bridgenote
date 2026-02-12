# BridgeNote

BridgeNote transforms pasted notes into summaries, action items, OneNote-ready pages, creative rewrites, and explain-like-I'm-5 versions.

## Quickstart
1. Install deps:
	- Frontend: `cd bridgenote/frontend && npm install`
	- Backend: `cd bridgenote/backend && npm install`
	- Agent: `c:/Users/kebeaver/source/repos/hackathon/.venv/Scripts/python.exe -m pip install -r bridgenote/agent/requirements.txt`
2. Configure env files:
	- `bridgenote/frontend/.env.local` (set `NEXT_PUBLIC_API_BASE_URL`)
	- `bridgenote/backend/.env` (set `AGENT_SERVICE_URL` + MCP endpoints)
	- `bridgenote/agent/.env` (set Foundry endpoint + deployment)
3. Run services:
	- Agent: `c:/Users/kebeaver/source/repos/hackathon/.venv/Scripts/python.exe bridgenote/agent/app/server.py`
	- Backend: `cd bridgenote/backend && npm run dev`
	- Frontend: `cd bridgenote/frontend && npm run dev`

## Project Layout
- frontend: Next.js UI
- backend: Node + Express API
- agent: Python Agent Framework service (Foundry-backed)
- mcp: MCP client configs (WorkIQ, GitHub, Learn)
- shared: shared transform logic
- design: workflow and diagrams

## Prerequisites
- Node.js 20+
- Python 3.10+
- Azure CLI (run `az login` for Foundry auth)

## Environment Setup

### Frontend
Create `bridgenote/frontend/.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

### Backend
Copy the example and edit as needed:
```
cp bridgenote/.env.example bridgenote/backend/.env
```
Key values:
- `AGENT_SERVICE_URL=http://localhost:8087`
- `MCP_WORKIQ_ENDPOINT=...` (optional)
- `MCP_GITHUB_ENDPOINT=...` (optional)
- `MCP_LEARN_ENDPOINT=...` (optional)

### Agent Service
Create `bridgenote/agent/.env`:
```
FOUNDRY_PROJECT_ENDPOINT=https://bridgepoint.ai.azure.com
FOUNDRY_MODEL_DEPLOYMENT_NAME=bridgenote
```

## Install Dependencies

### Frontend
```
cd bridgenote/frontend
npm install
```

### Backend
```
cd bridgenote/backend
npm install
```

### Agent Service
```
c:/Users/kebeaver/source/repos/hackathon/.venv/Scripts/python.exe -m pip install -r bridgenote/agent/requirements.txt
```

## Run Locally

### Start Agent Service (optional)
```
c:/Users/kebeaver/source/repos/hackathon/.venv/Scripts/python.exe bridgenote/agent/app/server.py
```

### Start Backend
```
cd bridgenote/backend
npm run dev
```

### Start Frontend
```
cd bridgenote/frontend
npm run dev
```

## Notes
- If the agent service is not running, the backend falls back to local transforms.
- The agent uses Azure CLI auth, so make sure `az login` has been run.
