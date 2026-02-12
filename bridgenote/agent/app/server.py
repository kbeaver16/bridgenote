import json
import os
from typing import Any

from agent_framework.azure import AzureAIProjectAgentProvider
from azure.identity.aio import AzureCliCredential
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel


class TransformRequest(BaseModel):
    note: str
    options: dict[str, Any] | None = None
    context: dict[str, Any] | None = None


app = FastAPI(title="BridgeNote Agent Service")


def _normalize_env() -> None:
    if os.getenv("AZURE_AI_PROJECT_ENDPOINT") is None:
        os.environ["AZURE_AI_PROJECT_ENDPOINT"] = os.getenv(
            "FOUNDRY_PROJECT_ENDPOINT", ""
        )
    if os.getenv("AZURE_AI_MODEL_DEPLOYMENT_NAME") is None:
        os.environ["AZURE_AI_MODEL_DEPLOYMENT_NAME"] = os.getenv(
            "FOUNDRY_MODEL_DEPLOYMENT_NAME", ""
        )


async def _build_agent():
    instructions = (
        "You are BridgeNote, an assistant that transforms raw notes into "
        "structured outputs. Generate a summary, action items, a OneNote-ready "
        "page, a creative rewrite, and an explain-like-I-am-five version. "
        "Return a JSON object with keys: summary (string), actionItems (array of strings), "
        "oneNotePage (string), creativeRewrite (string), explainLikeFive (string)."
    )

    credential = AzureCliCredential()
    provider = AzureAIProjectAgentProvider(credential=credential)
    await provider.__aenter__()
    agent = await provider.create_agent(
        name="BridgeNote",
        instructions=instructions,
    )

    return agent, provider, credential


@app.on_event("startup")
async def startup() -> None:
    load_dotenv(override=True)
    _normalize_env()
    agent, provider, credential = await _build_agent()
    app.state.agent = agent
    app.state.provider = provider
    app.state.credential = credential


@app.on_event("shutdown")
async def shutdown() -> None:
    provider = app.state.provider
    credential = app.state.credential
    await provider.__aexit__(None, None, None)
    await credential.__aexit__(None, None, None)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/transform")
async def transform(payload: TransformRequest) -> dict[str, Any]:
    if not payload.note.strip():
        raise HTTPException(status_code=400, detail="note is required")

    agent = app.state.agent
    prompt = (
        "Transform the note into JSON with keys summary, actionItems, oneNotePage, "
        "creativeRewrite, explainLikeFive.\n\n"
        f"Note:\n{payload.note}"
    )

    response = await agent.run(prompt)
    raw_text = getattr(response, "text", str(response))

    try:
        return json.loads(raw_text)
    except json.JSONDecodeError:
        return {
            "summary": raw_text,
            "actionItems": [],
            "oneNotePage": raw_text,
            "creativeRewrite": "",
            "explainLikeFive": ""
        }


def main() -> None:
    import uvicorn

    port = int(os.getenv("AGENT_PORT", "8087"))
    uvicorn.run(app, host="0.0.0.0", port=port)


if __name__ == "__main__":
    main()
