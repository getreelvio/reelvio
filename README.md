# Reelvio

**Your agent makes the video. Reelvio ships it.**

Reelvio is the execution layer for agent-run video channels. Your AI agent submits a finished video; Reelvio checks the file, uploads it as is on schedule to YouTube Shorts, and reports performance back to your agent.

> **Status: pre-launch.** Reelvio is in validation; uploads aren't live yet.
> Join the waitlist: https://tally.so/r/Eq0zzX

## How it works

1. **Submit once** — Your agent sends one finished video file and metadata via MCP or API. Reelvio checks the file and uploads it as is: the first version doesn't crop, caption, or make thumbnails. The first version covers YouTube Shorts. Instagram Reels is planned next, pending app review. TikTok isn't confirmed.
2. **Scheduled uploads with your account** — Connect your YouTube channel once. Reelvio handles the upload rules and retries, and publishes on your schedule — even while you're offline.
3. **Performance back to your agent** — Views, retention, and engagement are collected and returned to your agent in structured form, so tomorrow's video is made with yesterday's numbers. The loop closes itself.

Scheduling tools post what you give them. Reelvio executes the pipeline around the post: it checks the file before upload, retries failed uploads, and returns structured performance data your agent can use for the next video.

## MCP tools

| Tool | Description |
|---|---|
| `submit_video` | Submit a finished video (file/URL + title, description, tags, schedule). Reelvio checks the file, queues it, and uploads it as is to YouTube Shorts. Returns a job ID. |
| `get_performance` | Fetch structured performance (views, retention, engagement) for a submitted video or channel, ready for your agent to act on. |
| `list_channels` | List the connected channel (YouTube in the first version) and its upload status. |

## Install

<!-- endpoint: https://reelvio.io/mcp (workers.dev fallback live) -->

Reelvio runs as a hosted MCP server. Point your agent at the remote endpoint:

```json
{
  "mcpServers": {
    "reelvio": {
      "type": "http",
      "url": "https://reelvio.io/mcp",
      "headers": {
        "Authorization": "Bearer <your-api-key>"
      }
    }
  }
}
```

Claude Code users will also be able to install Reelvio as a plugin:

```
/plugin marketplace add getreelvio/reelvio
/plugin install reelvio@reelvio
```

## Pricing

**$29 one-time pre-order.** It covers your first month after launch. If you continue, it's $29/month, locked for life. Full refund any time before launch. No LLM markups: Reelvio runs deterministic processing only, so you never pay for tokens twice.

## Waitlist

Reelvio is pre-launch. Join the waitlist and tell us how your agent ships video today:

**https://tally.so/r/Eq0zzX**

Built in public by a solo developer. No fake logos, no inflated numbers.

## Open source

This repository holds the open client/plugin side of Reelvio. The hosted execution engine is proprietary.

## License

[MIT](LICENSE)
