const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const { StreamableHTTPClientTransport } = require("@modelcontextprotocol/sdk/client/streamableHttp.js");

const transport = new StreamableHTTPClientTransport(
  new URL(process.env.MCP_URL)
);

const client = new Client({
  name: "kapruka-ai-agent",
  version: "1.0.0"
});

let connected = false;

async function connect() {
  if (!connected) {
    await client.connect(transport);
    connected = true;
  }
}

async function call(toolName, params = {}) {
  await connect();

  const result = await client.callTool({
    name: toolName,
    arguments: { params }
  });

  return result.content[0].text;
}

// ✅ IMPORTANT EXPORT
module.exports = {
  call
};