# BridgeNote Agent Service

This service scaffolds a Microsoft Agent Framework-based agent for BridgeNote.
It is currently a placeholder until a model is configured.

## Setup
- Python 3.10+
- Install dependencies:
  - `pip install -r requirements.txt`
  - For debugging: `pip install debugpy agent-dev-cli --pre`

## Environment
Copy `.env.example` to `.env` and set your model values.

## Run (HTTP Server)
- `python app/server.py`

## Debug (Agent Inspector)
Use the VS Code tasks and launch configuration in `.vscode/` to run with Agent Inspector.
