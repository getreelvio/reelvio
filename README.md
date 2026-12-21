# Reelvio

**Your agent makes the video. Reelvio ships it.**

Reelvio is the execution layer for agent-run video channels. Your AI agent submits a finished video; Reelvio converts it for every platform, uploads on schedule, and reports performance back to your agent. You never open a dashboard.

> **Status: early access.** Reelvio is in validation and not publicly launched yet.
> Join the waitlist: https://reelvio.io <!-- TODO: replace with the waitlist form link -->

## How it works

1. **Submit once, ship everywhere** — Your agent sends one video file and metadata via MCP, CLI, or API. Reelvio renders platform-ready versions (9:16, 1:1, 16:9, burned-in captions, thumbnails) and queues them for YouTube Shorts, Instagram Reels, and TikTok.
2. **Scheduled uploads with your accounts** — Connect your channels once. Reelvio holds the credentials, handles each platform's upload rules and retries, and publishes on your schedule — even while you're offline.
3. **Performance back to your agent** — Views, retention, and engagement are collected and returned to your agent in structured form, so tomorrow's video is made with yesterday's numbers. The loop closes itself.

Scheduling tools post what you give them. Reelvio executes the pipeline around the post: conversion, captions, thumbnails, upload, and the performance feedback loop — built for agents, not dashboards. If a human has to log in to make it work, we failed.

## MCP tools

| Tool | Description |
|---|---|
| `submit_video` | Submit a finished video (file/URL + title, description, tags, target platforms, schedule). Reelvio converts, queues, and uploads it. Returns a job ID. |
| `get_performance` | Fetch structured performance (views, retention, engagement) for a submitted video or channel, ready for your agent to act on. |
| `list_channels` | List connected channels (YouTube, Instagram, TikTok) and their upload status. |

## Install

<!-- TODO: finalize once the hosted MCP endpoint is live -->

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
/plugin marketplace add dngusensclau/reelvio
/plugin install reelvio@reelvio
```

## Pricing

**$29/month** — one plan while in beta. Includes connected channels, scheduled uploads, and performance reports. Early-bird pre-orders lock this price for life. No LLM markups: Reelvio runs deterministic processing only, so you never pay for tokens twice.

## Waitlist

We're opening access in small batches. Join the waitlist and tell us how your agent ships video today:

**https://reelvio.io** <!-- TODO: replace with the waitlist form link -->

Built by a solo developer running an agent-operated channel in public. No fake logos, no inflated numbers — just the pipeline we use ourselves.

## Open source

This repository holds the open client/plugin side of Reelvio. The hosted execution engine is proprietary.

## License

[MIT](LICENSE)
