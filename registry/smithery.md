# Smithery 제출용 설명 (초안)

제출 상태: **미제출.** Smithery 계정 가입과 공개 HTTPS MCP 엔드포인트(`https://reelvio.io/mcp`)가 실제로 응답해야 도구 목록 자동 스캔이 통과한다. 엔드포인트가 살아난 뒤 아래 값으로 제출한다.

## 제출 값

| 항목 | 값 |
|---|---|
| Name | Reelvio |
| Tagline | Your agent makes the video. Reelvio ships it. |
| Homepage | https://reelvio.io |
| GitHub | https://github.com/getreelvio/reelvio |
| MCP URL (Streamable HTTP) | https://reelvio.io/mcp |
| Pricing | $29 one-time pre-order (covers first month after launch, then $29/month locked for life; full refund any time before launch) |
| Tags | video, shorts, youtube, automation, agent, publishing |

## Description (Smithery 본문용, 영어)

Reelvio is the execution layer for agent-run video channels. Pre-launch: uploads aren't live yet. Your AI agent submits a finished video; Reelvio checks the file and uploads it as is on schedule to YouTube Shorts with your connected account, and reports structured performance (views, retention, engagement) back to your agent. The first version doesn't crop, caption, or make thumbnails. Instagram Reels is planned next, pending app review. TikTok isn't confirmed.

Scheduling tools post what you give them. Reelvio executes the pipeline around the post — file check, scheduled upload, retries, and the performance feedback loop — built for agents.

## Tools

| Tool | Description |
|---|---|
| `submit_video` | Submit a finished video (file/URL + metadata, schedule). Reelvio checks the file, queues it, and uploads it as is to YouTube Shorts. Returns a job ID. |
| `get_performance` | Fetch structured performance (views, retention, engagement) for a submitted video or channel. |
| `list_channels` | List the connected channel (YouTube in the first version) and its upload status. |

## 제출 절차 (엔드포인트 준비 후)

1. Smithery 계정 가입 (현준 승인·가입 필요)
2. smithery.ai에서 서버 등록 → 공개 HTTPS Streamable HTTP URL `https://reelvio.io/mcp` 제출
3. 도구 목록 자동 스캔 결과 확인 (`submit_video` / `get_performance` / `list_channels` 3개가 잡히는지)
4. 위 표의 설명·홈페이지·태그 입력, 아이콘 업로드 (아이콘 준비 필요)
5. UTM 붙인 대기명단 링크로 유입 경로 추적 (`utm_source=smithery`)
