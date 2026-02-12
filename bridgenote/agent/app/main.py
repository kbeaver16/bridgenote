import asyncio
import os

from agent_framework.azure import AzureAIProjectAgentProvider
from azure.ai.agentserver.agentframework import from_agent_framework
from azure.identity.aio import AzureCliCredential
from dotenv import load_dotenv


def _normalize_env() -> None:
    if os.getenv("AZURE_AI_PROJECT_ENDPOINT") is None:
        os.environ["AZURE_AI_PROJECT_ENDPOINT"] = os.getenv(
            "FOUNDRY_PROJECT_ENDPOINT", ""
        )
    if os.getenv("AZURE_AI_MODEL_DEPLOYMENT_NAME") is None:
        os.environ["AZURE_AI_MODEL_DEPLOYMENT_NAME"] = os.getenv(
            "FOUNDRY_MODEL_DEPLOYMENT_NAME", ""
        )


async def build_agent():
    """Create the BridgeNote agent hosted in Foundry."""
    instructions = (
        "You are BridgeNote, an assistant that transforms raw notes into "
        "structured outputs. Generate a summary, action items, a OneNote-ready "
        "page, a creative rewrite, and an explain-like-I-am-five version. "
        "Keep outputs concise and easy to scan."
    )

    async with (
        AzureCliCredential() as credential,
        AzureAIProjectAgentProvider(credential=credential) as provider,
    ):
        agent = await provider.create_agent(
            name="BridgeNote",
            instructions=instructions,
        )
        return agent


async def main() -> None:
    load_dotenv(override=True)
    _normalize_env()
    agent = await build_agent()
    from_agent_framework(agent).run()


if __name__ == "__main__":
    asyncio.run(main())
