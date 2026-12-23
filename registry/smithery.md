# Smithery 제출 기록 (종료로 제출 불가)

제출 상태: **제출 불가 (2026-12-23 확인).** Smithery는 2026-10-31 프록시·계정 서비스를 종료했고, 현재는 Arcade가 운영하는 큐레이션 디렉터리만 남아 가입·서버 제출 경로가 없다 (https://www.smithery.ai/future). 아래 값은 기록용으로만 남긴다. 공식 MCP 레지스트리 `io.reelvio/reelvio` v0.1.0은 발행 완료됐다.

## 제출 값

| 항목 | 값 |
|---|---|
| Name | Reelvio |
| Tagline | Your agent makes the video. Reelvio ships it. |
| Homepage | https://reelvio.io |
| GitHub | https://github.com/getreelvio/reelvio |
| MCP URL (Streamable HTTP) | https://reelvio.io/mcp |
| Privacy policy | https://reelvio.io/privacy |
| Authentication | None (pre-launch stub) |
| Pricing | $29 one-time pre-order (covers first month after launch, then $29/month locked for life; full refund any time before launch) |
| Tags | video, shorts, youtube, automation, agent, publishing |

## Description (Smithery 본문용, 영어)

Reelvio is the execution layer for agent-run video channels. Pre-launch: uploads aren't live yet. Your AI agent submits a finished video; Reelvio checks the file and uploads it as is on schedule to YouTube Shorts with your connected account, and reports structured performance (views, retention, engagement) back to your agent. The first version doesn't crop, caption, or make thumbnails. Instagram Reels is planned next, pending app review. TikTok isn't confirmed.

Scheduling tools post what you give them. Reelvio executes the pipeline around the post — file check, scheduled upload, retries, and the performance feedback loop — built for agents.

## Tools

| Tool | Description |
|---|---|
| `submit_video` | Submit a finished video by URL (`video_url`, `platforms`, optional `title`, `description`, `scheduled_at`). Planned: Reelvio checks the file, queues it, uploads it as is to YouTube Shorts, and returns a submission ID. Pre-launch: returns waitlist information. |
| `get_performance` | Get performance metrics for a submitted video by `submission_id`. Pre-launch: returns waitlist information. |
| `list_channels` | List the publishing channels connected to the account (YouTube in the first version). Pre-launch: returns waitlist information. |

위 표는 저장소의 스텁(`worker/src/index.js`) 기준이다. MVP 설계의 도구는 5개이며 `get_job_status`와 `cancel_job`은 아직 스텁에 없다. 스캔에 잡히지 않는 도구는 설명에 적지 않는다.

## 제출 절차 (제출 전 조건 충족 후)

1. Smithery 계정 가입 (현준 승인·가입 필요)
2. smithery.ai에서 서버 등록 → 공개 HTTPS Streamable HTTP URL `https://reelvio.io/mcp` 제출
3. 도구 목록 자동 스캔 결과 확인
   - `submit_video` / `get_performance` / `list_channels` 3개가 잡히는지
   - `submit_video`의 `platforms`가 `youtube`만 허용하고, 설명에 변환(`platform conversion`)이 없는지. 옛 문구가 나오면 Worker가 재배포되지 않은 것이므로 멈춘다.
4. 위 표의 설명·홈페이지·태그 입력, 아이콘 업로드 (후보: `brand/profile.png`, `brand/profile-cream.png`, 현준 선택)
5. UTM 붙인 대기명단 링크로 유입 경로 추적 (`utm_source=smithery`)
