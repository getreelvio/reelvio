// Reelvio minimal MCP endpoint (pre-launch stub).
// Streamable HTTP transport, JSON-RPC 2.0. Tools return waitlist guidance
// until the execution pipeline launches.

const WAITLIST_URL = "https://tally.so/r/Eq0zzX";
const SERVER_INFO = { name: "reelvio", version: "0.1.0" };
const PROTOCOL_VERSION = "2025-03-26";

const TOOLS = [
  {
    name: "submit_video",
    description:
      "Submit a finished video for the Reelvio pipeline: file check, scheduled upload to YouTube Shorts, and performance reporting. The first version does not crop, caption, or make thumbnails. Pre-launch: returns waitlist information.",
    inputSchema: {
      type: "object",
      properties: {
        video_url: { type: "string", description: "URL of the finished video file." },
        platforms: {
          type: "array",
          items: { type: "string", enum: ["youtube"] },
          description: "Target platform. First version: YouTube Shorts only.",
        },
        title: { type: "string" },
        description: { type: "string" },
        scheduled_at: { type: "string", description: "ISO 8601 publish time." },
      },
      required: ["video_url", "platforms"],
    },
  },
  {
    name: "get_performance",
    description:
      "Get performance metrics for a video previously submitted through Reelvio. Pre-launch: returns waitlist information.",
    inputSchema: {
      type: "object",
      properties: {
        submission_id: { type: "string", description: "ID returned by submit_video." },
      },
      required: ["submission_id"],
    },
  },
  {
    name: "list_channels",
    description:
      "List the publishing channels connected to this Reelvio account. Pre-launch: returns waitlist information.",
    inputSchema: { type: "object", properties: {} },
  },
];

const WAITLIST_TEXT =
  `Reelvio is in pre-launch validation and is not accepting submissions yet. ` +
  `Join the waitlist at ${WAITLIST_URL} — pre-order is $29 one-time, covers your first month after launch, then $29/month locked for life. Full refund any time before launch. ` +
  `Learn more at https://reelvio.io`;

function jsonRpc(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function handleMessage(msg) {
  const { id, method, params } = msg ?? {};
  switch (method) {
    case "initialize":
      return jsonRpc(id, {
        protocolVersion: params?.protocolVersion ?? PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
        instructions:
          "Reelvio executes the short-form video pipeline around the post: file check, scheduled upload to YouTube Shorts, performance reporting. Pre-launch — uploads are not live yet, and tools currently return waitlist information.",
      });
    case "notifications/initialized":
    case "notifications/cancelled":
      return null; // notifications get no response
    case "ping":
      return jsonRpc(id, {});
    case "tools/list":
      return jsonRpc(id, { tools: TOOLS });
    case "tools/call": {
      const name = params?.name;
      if (!TOOLS.some((t) => t.name === name)) {
        return jsonRpcError(id, -32602, `Unknown tool: ${name}`);
      }
      return jsonRpc(id, {
        content: [{ type: "text", text: WAITLIST_TEXT }],
        isError: false,
      });
    }
    default:
      if (id === undefined) return null;
      return jsonRpcError(id, -32601, `Method not found: ${method}`);
  }
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version",
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }
    if (request.method === "GET") {
      return Response.json(
        {
          name: "Reelvio MCP endpoint",
          status: "pre-launch",
          transport: "streamable-http",
          tools: TOOLS.map((t) => t.name),
          waitlist: WAITLIST_URL,
          website: "https://reelvio.io",
        },
        { headers: CORS }
      );
    }
    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: CORS });
    }
    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(jsonRpcError(null, -32700, "Parse error"), {
        status: 400,
        headers: CORS,
      });
    }
    const messages = Array.isArray(body) ? body : [body];
    const responses = messages.map(handleMessage).filter(Boolean);
    if (responses.length === 0) {
      return new Response(null, { status: 202, headers: CORS });
    }
    return Response.json(Array.isArray(body) ? responses : responses[0], {
      headers: CORS,
    });
  },
};
