import {
  summarize,
  actionItems,
  oneNoteFormat,
  creativeRewrite,
  explainLikeFive
} from "../../../shared/transformers/index.js";
import { fetchMcpContext } from "./mcpClient.js";

const agentServiceUrl = process.env.AGENT_SERVICE_URL || "";

async function callAgentService(note, options, context) {
  if (!agentServiceUrl) {
    return null;
  }

  const response = await fetch(`${agentServiceUrl}/transform`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ note, options, context })
  });

  if (!response.ok) {
    throw new Error("Agent service request failed.");
  }

  return response.json();
}

export async function runTransforms(note, options = {}) {
  const context = await fetchMcpContext(note, options.integrations || []);

  try {
    const agentResult = await callAgentService(note, options, context);
    if (agentResult) {
      return agentResult;
    }
  } catch (error) {
    console.warn("Agent service unavailable, falling back.", error);
  }

  return {
    summary: summarize(note, context),
    actionItems: actionItems(note, context),
    oneNotePage: oneNoteFormat(note, context),
    creativeRewrite: creativeRewrite(note, context),
    explainLikeFive: explainLikeFive(note, context)
  };
}
