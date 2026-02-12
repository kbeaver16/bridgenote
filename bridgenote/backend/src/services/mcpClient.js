const mcpEndpoints = {
  workiq: process.env.MCP_WORKIQ_ENDPOINT || "",
  github: process.env.MCP_GITHUB_ENDPOINT || "",
  learn: process.env.MCP_LEARN_ENDPOINT || ""
};

export function getMcpEndpoints() {
  return { ...mcpEndpoints };
}

function shouldUseIntegration(integrations, key) {
  if (!Array.isArray(integrations) || integrations.length === 0) {
    return true;
  }

  return integrations.map((entry) => String(entry).toLowerCase()).includes(key);
}

async function fetchWorkIqContext() {
  if (!mcpEndpoints.workiq) {
    return { status: "disabled", reason: "Missing MCP_WORKIQ_ENDPOINT" };
  }

  return { status: "stub", endpoint: mcpEndpoints.workiq };
}

async function fetchGithubContext() {
  if (!mcpEndpoints.github) {
    return { status: "disabled", reason: "Missing MCP_GITHUB_ENDPOINT" };
  }

  return { status: "stub", endpoint: mcpEndpoints.github };
}

async function fetchLearnContext() {
  if (!mcpEndpoints.learn) {
    return { status: "disabled", reason: "Missing MCP_LEARN_ENDPOINT" };
  }

  return { status: "stub", endpoint: mcpEndpoints.learn };
}

export async function fetchMcpContext(_note, integrations) {
  const useWorkIq = shouldUseIntegration(integrations, "workiq");
  const useGithub = shouldUseIntegration(integrations, "github");
  const useLearn = shouldUseIntegration(integrations, "learn");

  const [workiq, github, learn] = await Promise.all([
    useWorkIq ? fetchWorkIqContext() : Promise.resolve({ status: "skipped" }),
    useGithub ? fetchGithubContext() : Promise.resolve({ status: "skipped" }),
    useLearn ? fetchLearnContext() : Promise.resolve({ status: "skipped" })
  ]);

  return {
    endpoints: getMcpEndpoints(),
    workiq,
    github,
    learn
  };
}
