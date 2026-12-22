# Reelvio 랜딩 충돌 수정안

- **모델:** claude-opus-5-6
- **effort:** high
- **작성일:** 2026-12-22
- **상태:** 제안, 미적용. `index.html`을 포함한 기존 파일은 수정하지 않았고, 배포도 하지 않았다.
- **기준 파일:** 저장소의 `index.html` (`landing-v4.html`과 내용이 같음). 줄 번호는 모두 이 파일 기준이다.
- **확인하지 못한 것:** 라이브 사이트(reelvio.io)와 Gumroad 상품 페이지. 이번 세션에서 외부 페이지 접근이 허용되지 않았다.

## 1. 최종안 요약

충돌 5개는 서로 얽혀 있다. $29로 무엇을 사는지는 플랫폼과 변환 범위에 달려 있고, 데모 패널에는 충돌 2·3·4가 한꺼번에 들어 있다. 그래서 아래 네 문장을 기준으로 정하고, 랜딩의 모든 문구를 여기에 맞췄다.

| 항목 | 기준 문구 |
|---|---|
| 가격 | $29 one-time. It covers your first month after launch. If you continue, it's $29/month, locked for life. Full refund any time before launch. |
| 플랫폼 | The first version covers YouTube Shorts. Instagram Reels is planned next, pending app review. TikTok isn't confirmed. |
| 파일 처리 | Reelvio checks the file and uploads it as is. The first version doesn't crop, caption, or make thumbnails. |
| 현재 상태 | Pre-launch: uploads aren't live yet. |

헤드라인 "Your agent makes the video. Reelvio ships it."는 그대로 둔다. 변환을 빼도 맞는 말이다.

**적용 전에 현준이 정할 것 2가지**

1. **$29에 첫 달 이용료가 포함되는가?** 브리프와 CLAUDE.md에는 "일회성"과 "가격 고정"만 있고, "First month included"는 현재 랜딩 772행에만 있다. 이미 공개된 약속이라 유지하는 쪽으로 썼다. 아니라면 E2, E4를 고쳐야 한다.
2. **Gumroad 상품 설명이 위 가격·범위 문구와 같은가?** 결제는 Gumroad에서 일어나므로, 랜딩만 고치면 충돌이 결제 화면에 남는다.

## 2. 충돌별 수정안

적용 방법은 diff로 적었다. `-` 줄을 찾아 `+` 줄로 바꾸면 된다. 들여쓰기는 생략했으니 원래 들여쓰기를 유지한다. 여러 충돌에 걸친 수정은 한 곳에만 적고 번호로 참조했다.

### 충돌 1. 선주문 가격 문구

**현재 문구**

| 위치 | 문구 |
|---|---|
| 648행, 히어로 버튼 | "Pre-order early access — $29/mo, locked for life" |
| 650행, 히어로 안내 | "Opening access in small batches. Beta pricing locked for early pre-orders." |
| 761~762행, 가격 카드 | "$29 / month", "Early-bird pre-orders lock this price for life." |
| 771행, 가격 카드 버튼 | "Pre-order early access — $29" |
| 772행, 가격 카드 하단 | "First month included. Refundable any time before launch. Pre-orders are onboarded first." |
| 791행, 마지막 버튼 | "Pre-order early access — $29/mo" |
| 14행, og:description | "$29/mo in beta." |

**왜 문제인가**

- 같은 Gumroad 링크로 가는 버튼 3개의 가격 표기가 모두 다르다. 버튼만 보면 지금 월 구독이 시작되는 것으로 읽힌다.
- 지금 내는 돈과 출시 후 내는 돈을 구분해 주는 문장이 없다.
- "beta"라고 쓰지만 열려 있는 베타가 없다.

**수정 카피안**

- 버튼 3개 모두: **Pre-order early access — $29 one-time**
- 가격 카드: **$29 one-time pre-order** / **Covers your first month after launch. If you continue, it's $29/month, locked for life.**
- 카드 하단: **Not live yet. YouTube Shorts only at launch: no Instagram, TikTok, or video conversion. Full refund any time before launch.**

카드 하단 문구에 플랫폼과 변환 범위를 함께 넣은 것은, 결제 버튼 바로 옆에서 무엇이 빠지는지 알 수 있어야 하기 때문이다.

**적용 방법**

E1. 648행, 히어로 버튼

```diff
- <a class="btn btn-secondary" href="https://getreelvio.gumroad.com/l/iqpaz">Pre-order early access — $29/mo, locked for life</a>
+ <a class="btn btn-secondary" href="https://getreelvio.gumroad.com/l/iqpaz">Pre-order early access — $29 one-time</a>
```

E2. 650행, 히어로 안내 (충돌 5도 해결)

```diff
- <p class="cta-note">Opening access in small batches. Beta pricing locked for early pre-orders.</p>
+ <p class="cta-note">Pre-launch: uploads aren&rsquo;t live yet. The $29 covers your first month after launch. If you continue, it&rsquo;s $29/month, locked for life.</p>
```

E3. 755행, 가격 섹션 제목

```diff
- <h2>Simple pricing while in beta.</h2>
+ <h2>$29 once to pre-order. $29/month after launch.</h2>
```

E4. 760~762행, 가격 카드 상단

```diff
- <p class="plan">Beta plan</p>
- <p class="price">$29<span class="per"> / month</span></p>
- <p class="price-sub">Early-bird pre-orders lock this price for life.</p>
+ <p class="plan">Early access</p>
+ <p class="price">$29<span class="per"> one-time pre-order</span></p>
+ <p class="price-sub">Covers your first month after launch. If you continue, it&rsquo;s $29/month, locked for life.</p>
```

E5. 771~772행, 가격 카드 버튼과 하단 (충돌 2·3도 해결)

```diff
- <a class="btn btn-primary" href="https://getreelvio.gumroad.com/l/iqpaz">Pre-order early access — $29</a>
- <p class="price-fine">First month included. Refundable any time before launch. Pre-orders are onboarded first.</p>
+ <a class="btn btn-primary" href="https://getreelvio.gumroad.com/l/iqpaz">Pre-order early access — $29 one-time</a>
+ <p class="price-fine">Not live yet. YouTube Shorts only at launch: no Instagram, TikTok, or video conversion. Full refund any time before launch.</p>
```

E6. 776행, "Why pre-order?"

```diff
- <p><strong>Why pre-order?</strong> Access opens in small batches, and pre-orders get onboarded first — with beta pricing locked for life, even as the plan grows.</p>
+ <p><strong>Why pre-order?</strong> Access will open in small batches, and pre-orders go first. Your price stays at $29/month for life.</p>
```

E7. 791행, 마지막 버튼

```diff
- <a class="btn btn-secondary" href="https://getreelvio.gumroad.com/l/iqpaz">Pre-order early access — $29/mo</a>
+ <a class="btn btn-secondary" href="https://getreelvio.gumroad.com/l/iqpaz">Pre-order early access — $29 one-time</a>
```

E8. 14행, og:description (충돌 2·3도 해결)

```diff
- <meta property="og:description" content="Submit once via MCP, CLI, or API. Reelvio converts, schedules, and uploads to YouTube Shorts, Instagram Reels, and TikTok — then returns performance data to your agent. $29/mo in beta.">
+ <meta property="og:description" content="Your agent submits a finished video via MCP or API. Reelvio uploads it to YouTube Shorts on schedule, then returns performance data. Pre-launch. $29 one-time pre-order, $29/month after launch.">
```

### 충돌 2. 변환 범위

**현재 문구**

| 위치 | 문구 |
|---|---|
| 7행, meta description | "Reelvio converts it for every platform" |
| 19행, twitter:description | "Conversion, scheduled uploads, and performance feedback" |
| 643행, 서브헤드 | "Reelvio converts it for every platform, uploads on schedule, and reports performance back to your agent." |
| 675행, 데모 중앙 | "Convert · caption / thumbnail · upload · report" |
| 684행, 데모 YouTube 카드 | "9:16 · captions burned in" |
| 721행, 기능 01 | "Reelvio renders platform-ready versions — 9:16, 1:1, 16:9, burned-in captions, thumbnails" |
| 744행, 차별화 인용문 | "Reelvio runs the whole pipeline: conversion, captions, thumbnails, upload, and the performance feedback loop" |
| 745행, 차별화 본문 | "Reelvio converts it for YouTube Shorts, Instagram Reels, and TikTok" |
| 765행, 가격 카드 | "Platform conversion: formats, captions, thumbnails" |

**왜 문제인가**

- `MVP-DESIGN.md` 80행에서 변환 파이프라인을 뺐다. 첫 버전은 규격을 확인한 뒤 원본 그대로 올린다.
- 변환이 가격 카드의 포함 항목에 있어서, 선주문자는 첫 버전에 없는 기능에 돈을 내게 된다.
- 자막이나 썸네일을 맡길 생각으로 덜 끝난 파일을 보내는 고객이 생길 수 있다.

**수정 카피안**

- 기능 01: **Submit the finished file** / **Your agent sends one finished video and its metadata via MCP or API. Reelvio checks it against YouTube Shorts specs and uploads it as is. The first version doesn't crop, caption, or make thumbnails.**
- 데모 중앙: **Check · schedule / upload · report**
- 차별화의 무게를 변환에서 "올린 뒤 결과가 에이전트에게 돌아온다"로 옮긴다. `MVP-DESIGN.md` 18행이 핵심으로 꼽은 부분이다. CLAUDE.md의 공식 문장 "Postiz and Spoolt schedule posts. Reelvio executes the pipeline around the post"는 유지한다.

**적용 방법**

E9. 7행, meta description

```diff
- <meta name="description" content="Reelvio is the execution layer for agent-run video channels. Your AI agent submits a finished video; Reelvio converts it for every platform, uploads on schedule, and reports performance back to your agent.">
+ <meta name="description" content="Reelvio is the execution layer for agent-run video channels. Your AI agent submits a finished video; Reelvio uploads it on schedule and reports performance back to your agent. Pre-launch, starting with YouTube Shorts.">
```

E10. 19행, twitter:description

```diff
- <meta name="twitter:description" content="The execution layer for agent-run video channels. Conversion, scheduled uploads, and performance feedback — no dashboard.">
+ <meta name="twitter:description" content="The execution layer for agent-run video channels. Scheduled uploads and performance feedback, starting with YouTube Shorts. Pre-launch.">
```

E11. 643행, 서브헤드 (충돌 3도 해결)

```diff
- <p class="subhead">Reelvio is the execution layer for agent-run video channels. Your AI agent submits a finished video; Reelvio converts it for every platform, uploads on schedule, and reports performance back to your agent. You never open a dashboard.</p>
+ <p class="subhead">Reelvio is the execution layer for agent-run video channels. Your AI agent submits a finished video; Reelvio checks it, uploads it on schedule, and reports performance back to your agent. Starting with YouTube Shorts.</p>
```

E12. 675행, 데모 중앙 (단계가 4개라 아래 진행 막대 4칸과 맞는다)

```diff
- <small>Convert · caption<br>thumbnail · upload · report</small>
+ <small>Check · schedule<br>upload · report</small>
```

E13. 684행, 데모 YouTube 카드

```diff
- <span><span class="p-name">YouTube Shorts</span><br><span class="p-meta">9:16 · captions burned in</span></span>
+ <span><span class="p-name">YouTube Shorts</span><br><span class="p-meta">Uploaded as is · 18:00</span></span>
```

E14. 714~715행, 기능 섹션 제목 (충돌 5도 해결)

```diff
- <h2>One submission. The whole pipeline runs itself.</h2>
- <p>Everything after &ldquo;the video is finished&rdquo; — the part that still eats your evenings — handled end to end.</p>
+ <h2>One submission. Upload and reporting handled.</h2>
+ <p>What Reelvio will do after your agent finishes the video. This is the plan for the first version; it isn&rsquo;t live yet.</p>
```

E15. 720~721행, 기능 01 (충돌 3도 해결)

```diff
- <h3>Submit once, ship everywhere</h3>
- <p>Your agent sends one video file and metadata via MCP, CLI, or API. Reelvio renders platform-ready versions — 9:16, 1:1, 16:9, burned-in captions, thumbnails — and queues them for YouTube Shorts, Instagram Reels, and TikTok.</p>
+ <h3>Submit the finished file</h3>
+ <p>Your agent sends one finished video and its metadata via MCP or API. Reelvio checks it against YouTube Shorts specs and uploads it as is. The first version doesn&rsquo;t crop, caption, or make thumbnails.</p>
```

E16. 744~745행, 차별화 인용문과 본문

```diff
- <blockquote>Scheduling tools post what you give them. Reelvio runs the whole pipeline: conversion, captions, thumbnails, upload, and the performance feedback loop — built for agents, not dashboards. If a human has to log in to make it work, we failed.</blockquote>
- <p>Postiz and Spoolt schedule posts. Reelvio executes the pipeline around the post: your agent submits one finished video, and Reelvio converts it for YouTube Shorts, Instagram Reels, and TikTok, uploads on schedule with your connected accounts, and returns structured performance data to your agent.</p>
+ <blockquote>Built for agents, not dashboards. Your agent submits the finished video, and the results come back to your agent.</blockquote>
+ <p>Postiz and Spoolt schedule posts. Reelvio executes the pipeline around the post: it checks the file before upload, retries failed uploads, and returns structured performance data your agent can use for the next video.</p>
```

E17. 764~768행, 가격 카드 포함 항목 (충돌 3도 해결)

```diff
- <li>Connected channels — YouTube Shorts, Instagram Reels, TikTok</li>
- <li>Platform conversion: formats, captions, thumbnails</li>
- <li>Scheduled uploads with retries, on your accounts</li>
- <li>Structured performance reports back to your agent</li>
- <li>MCP, CLI, and API access</li>
+ <li>Scheduled uploads to your YouTube channel, with retries</li>
+ <li>Spec check before every upload</li>
+ <li>Structured performance data back to your agent</li>
+ <li>MCP and API access</li>
```

### 충돌 3. 플랫폼 범위

**현재 문구**

| 위치 | 문구 |
|---|---|
| 658행, 데모 상단 | "agent → reelvio → everywhere" |
| 665행, 데모 로그 | "platforms: [shorts, reels, tiktok]" |
| 682~697행, 데모 카드 | YouTube Shorts, Instagram Reels, TikTok 모두 완료 체크 표시 |
| 702행, 데모 하단 | "Three platforms out" |
| 725~726행, 기능 02 | "Scheduled uploads with your accounts", "Connect your channels once. … handles each platform's upload rules" |
| 746행, 차별화 마무리 | "One submission, every platform, numbers back — no dashboard, no manual re-uploads, no single-platform lock-in." |
| 764행, 가격 카드 | "Connected channels — YouTube Shorts, Instagram Reels, TikTok" |

14·655·721·745행에도 세 플랫폼이 나온다. 각각 E8, E22, E15, E16에서 고친다.

**왜 문제인가**

- 설계는 YouTube 하나로 시작한다(43행). Instagram은 앱 심사가 필요하고(35행), TikTok은 "사람 개입 요건과 충돌해 불확실"로 표시돼 있다(86행).
- "no single-platform lock-in"은 플랫폼이 하나인 첫 버전과 정면으로 어긋난다.
- TikTok이나 Instagram 때문에 선주문한 사람은 출시 때 쓸 것이 없다.

**수정 카피안**

- 차별화 마무리: **The first version covers YouTube Shorts. Instagram Reels is planned next, pending app review. TikTok isn't confirmed.**
- 기능 02: **Scheduled uploads to your channel** / **Connect your YouTube channel once. Reelvio holds the credentials, uploads on your schedule, and retries failed uploads — even while you're offline. If a retry fails too, your agent gets the error.**
- 데모에는 YouTube 카드만 남긴다. "planned" 표시를 단 카드를 두는 방법도 있지만, "Published" 열에 두면 이미 게시된 것으로 오해하기 쉽다.

**적용 방법**

E18. 665행, 데모 로그 (`youtube`는 MCP 스텁의 실제 입력값과 같은 이름)

```diff
- <li class="dim">platforms: [shorts, reels, tiktok]</li>
+ <li class="dim">platforms: [youtube]</li>
```

E19. 687~696행, 데모의 Instagram·TikTok 카드 삭제

```diff
- <div class="platform">
- <span class="thumb" aria-hidden="true"><span class="dur">0:42</span></span>
- <span><span class="p-name">Instagram Reels</span><br><span class="p-meta">9:16 · cover frame set</span></span>
- <span class="check" aria-hidden="true">&#10003;</span>
- </div>
- <div class="platform">
- <span class="thumb" aria-hidden="true"><span class="dur">0:42</span></span>
- <span><span class="p-name">TikTok</span><br><span class="p-meta">9:16 · scheduled 18:00</span></span>
- <span class="check" aria-hidden="true">&#10003;</span>
- </div>
```

E20. 725~726행, 기능 02

```diff
- <h3>Scheduled uploads with your accounts</h3>
- <p>Connect your channels once. Reelvio holds the credentials, handles each platform&rsquo;s upload rules and retries, and publishes on your schedule — even while you&rsquo;re offline.</p>
+ <h3>Scheduled uploads to your channel</h3>
+ <p>Connect your YouTube channel once. Reelvio holds the credentials, uploads on your schedule, and retries failed uploads — even while you&rsquo;re offline. If a retry fails too, your agent gets the error.</p>
```

E21. 746행, 차별화 마무리

```diff
- <p>One submission, every platform, numbers back — no dashboard, no manual re-uploads, no single-platform lock-in.</p>
+ <p>The first version covers YouTube Shorts. Instagram Reels is planned next, pending app review. TikTok isn&rsquo;t confirmed.</p>
```

### 충돌 4. 데모 숫자에 예시 표기 없음

**현재 문구**

- 668행, 데모 로그: "← 12,408 views · 71% retention"
- 655행, 데모 패널의 aria-label: "Demo: your agent submits a video, Reelvio converts and publishes it to YouTube Shorts, Instagram Reels, and TikTok, then returns performance numbers to your agent."

**왜 문제인가**

- 12,408처럼 끝자리까지 있는 숫자는 실제 성과로 보인다. 업로드 기능이 없으므로 실제 데이터일 수 없다.
- 같은 페이지 793행의 "no inflated numbers"와도 부딪힌다.
- 패널에 `role="img"`가 있어 스크린 리더는 안쪽 글 대신 aria-label을 읽는다. 화면에만 표기하면 스크린 리더 사용자는 예시인 줄 모른다.

**수정 카피안**

- 데모 상단: **example run · agent → reelvio → youtube shorts**
- 데모 하단: **Example only. Numbers are illustrative, not real results.**

숫자 자체는 그대로 둔다. 숫자 바로 옆에 "(example)"을 붙이는 방법은 뺐다. 로그 줄은 칸을 넘으면 말줄임표로 잘리고, 애니메이션 때문에 사라지는 순간도 있다. 상단과 하단 표기는 항상 보이고, 패널을 캡처해도 함께 남는다.

**적용 방법**

E22. 655행, aria-label

```diff
- <div class="demo-panel" role="img" aria-label="Demo: your agent submits a video, Reelvio converts and publishes it to YouTube Shorts, Instagram Reels, and TikTok, then returns performance numbers to your agent.">
+ <div class="demo-panel" role="img" aria-label="Example with illustrative numbers, not real results: your agent submits a video, Reelvio checks it and uploads it to YouTube Shorts on schedule, then returns performance numbers to your agent.">
```

E23. 658행, 데모 상단 (충돌 3도 해결)

```diff
- <span>agent &rarr; reelvio &rarr; everywhere</span>
+ <span>example run &middot; agent &rarr; reelvio &rarr; youtube shorts</span>
```

E24. 702~704행, 데모 하단 (충돌 3도 해결)

```diff
- <span><b>Three platforms</b> out</span>
- <span><b>Numbers back</b> to your agent</span>
- <span>Called via <b>MCP · CLI · API</b></span>
+ <span><b>One scheduled upload</b> out</span>
+ <span><b>Numbers back</b> to your agent</span>
+ <span>Called via <b>MCP · API</b></span>
+ <span><b>Example only.</b> Numbers are illustrative, not real results.</span>
```

### 충돌 5. "The pipeline we use ourselves"

**현재 문구**

- 793행, 신뢰 문구: "Built by a solo developer running an agent-operated channel in public. No fake logos, no inflated numbers — just the pipeline we use ourselves."
- 이미 작동하는 것처럼 읽히는 문구도 같은 문제다. 731행 "The loop closes itself."와 786행 "We're opening access in small batches."가 그렇다.

**왜 문제인가**

- 업로드 파이프라인은 아직 없고, 검증을 통과해야 개발을 시작한다. 직접 쓴다는 말은 사실이 아니다.
- 이 문구는 신뢰를 얻으려는 자리에 있어서, 거짓으로 드러나면 손해가 가장 크다.
- "running an agent-operated channel in public"도 저장소에서 근거를 찾지 못했다.

**수정 카피안**

- 신뢰 문구: **Built by a solo developer. No fake logos, no inflated numbers. The upload pipeline isn't built yet.**

공개 운영 중인 채널이 실제로 있다면 첫 문장을 "Built by a solo developer running an agent-operated channel in public."로 되돌리고 채널 링크를 건다.

**적용 방법**

E25. 731행, 기능 03

```diff
- <p>Views, retention, and engagement are collected and returned to your agent in structured form, so tomorrow&rsquo;s video is made with yesterday&rsquo;s numbers. The loop closes itself.</p>
+ <p>Reelvio collects views, retention, and engagement after each upload and returns them as structured data, so your agent can use them for the next video.</p>
```

E26. 786행, 마지막 섹션 안내

```diff
- <p class="lead">We&rsquo;re opening access in small batches. Join the waitlist and tell us how your agent ships video today — or pre-order to be onboarded first.</p>
+ <p class="lead">Access will open in small batches. Join the waitlist and tell us how your agent ships video today — or pre-order to be onboarded first.</p>
```

E27. 793행, 신뢰 문구

```diff
- <p class="trust">Built by a solo developer running an agent-operated channel in public. No fake logos, no inflated numbers — just the pipeline we use ourselves.</p>
+ <p class="trust">Built by a solo developer. No fake logos, no inflated numbers. The upload pipeline isn&rsquo;t built yet.</p>
```

## 3. 목록에 없던 문제

**수정안에 이미 반영한 것**

- **CLI:** 랜딩은 "MCP, CLI, API"를 약속하지만 설계는 CLI를 뒤로 미루고 MCP와 REST만 만든다(88행). CLI를 모두 뺐다(E8, E15, E17, E24).
- **대시보드:** "You never open a dashboard"와 "If a human has to log in to make it work, we failed"는 계정 연결용 최소 대시보드가 있는 설계(47행)와 맞지 않는다. 두 문장을 뺐다(E11, E16).
- **여러 계정:** 설계에서 다중 계정은 빠져 있다(51행). "channels", "accounts"를 단수로 바꿨다(E17, E20).

**현준의 판단이 필요한 것**

- **사용량 제한:** 설계에는 월 영상 수와 파일 크기 제한이 있지만(89행) 랜딩에는 없다. 수치가 정해지면 가격 카드에 넣는다. 그 전에 알리려면 "Monthly video and file-size limits will apply."를 E5 하단에 덧붙인다.
- **중단할 경우:** 검증에 실패하면 개발하지 않는다는 사실이 랜딩에 없다. "If we don't launch, you get a full refund."를 E5 하단에 덧붙이기를 권한다. 새로 명시하는 약속이라 diff에는 넣지 않았다.
- **개인정보처리방침:** `privacy.html` 37행은 선주문이 아직 열리지 않은 것처럼 "If pre-orders open"이라고 쓰고, 48행 업체 목록에는 Gumroad가 없다. 선주문이 이미 열려 있으니 고쳐야 한다.

## 4. 같은 문구가 남아 있는 다른 곳

랜딩만 고치면 아래에서 충돌이 다시 나타난다. 이번 제안의 diff에는 포함하지 않았다.

| 위치 | 남아 있는 충돌 |
|---|---|
| Gumroad 상품 페이지 | 미확인. 가격과 범위를 직접 대조해야 함 |
| `worker/src/index.js` 13·52·72행 | 변환 약속, "$29/mo, locked for life". 고친 뒤 Worker 재배포 필요 |
| `worker/src/index.js` 20행 | 입력값에 instagram, tiktok 포함 |
| `README.md` 5·12~16·22·24·55·63행 | 변환, 세 플랫폼, CLI, 월 가격, "the pipeline we use ourselves" |
| `registry/smithery.md` 14·19·21·27·29행 | 변환, 세 플랫폼, 월 가격. 제출 전에 수정 |
| `server.json`, `registry/server.json` | "Reelvio converts" |
| `plugin.json`, `marketplace.json` (`.claude-plugin/`, `registry/.claude-plugin/`) | 설명과 키워드에 변환, 세 플랫폼 |
| `privacy.html` 29행 | "format conversion" |
| `landing/index.html` | 랜딩 사본. 계속 쓸 파일이면 함께 갱신 |

## 5. 적용 우선순위

E1~E27은 **한 커밋으로 한꺼번에 적용하기를 권한다.** 일부만 적용하면 새 문구와 옛 문구가 다시 충돌한다. 나눠야 한다면 아래 순서로 한다.

| 순서 | 대상 | 이유 |
|---|---|---|
| 1 | E1~E7, E17, Gumroad 상품 설명 | 돈을 내는 사람이 보는 조건이다 |
| 2 | E11~E16, E18~E24 | 본문과 데모의 범위를 맞추고 예시 표기를 넣는다. 데모 수정은 서로 얽혀 있어 나누지 않는다 |
| 3 | E25~E27 | 사실이 아닌 신뢰 문구와 완료형 표현을 없앤다 |
| 4 | E8~E10 | 검색 결과와 링크 미리보기 문구다 |
| 5 | 4절의 다른 파일 | 레지스트리 제출과 배포 글 게시 전에 끝낸다 |

**적용할 때 주의할 점**

- GitHub Pages가 main 브랜치 루트를 서빙하므로(`DEPLOY.md` 6행) main에 푸시하면 곧 배포된다. 현준의 승인이 먼저다.
- 이 제안서도 main에 푸시하면 공개될 수 있다. 공개를 원하지 않으면 커밋하지 않는다.
- 이미 선주문한 사람이 있다면 바뀐 범위를 알리고 환불을 안내한다. 설계 91행에도 같은 항목이 있다. 선주문 유무는 확인하지 않았다.
- 배포 전에 데모 패널을 데스크톱과 모바일 폭에서 눈으로 확인한다. 카드가 3개에서 1개로 줄고 하단에 한 줄이 늘어난다. 이 제안은 브라우저에서 렌더링해 보지 않았다.

## 6. 적용 후 랜딩이 약속하는 범위

수정안을 적용하면 랜딩은 다음을 약속한다. Reelvio는 아직 출시 전이며 업로드 기능은 작동하지 않는다. 첫 버전에서는 에이전트가 MCP나 API로 완성 영상을 제출하면, Reelvio가 규격을 확인하고 원본 그대로 고객의 YouTube 채널에 예약 업로드한다. 실패하면 재시도하고, 그래도 안 되면 에이전트에게 오류를 알린다. 업로드 후에는 조회수, 리텐션, 참여 데이터를 구조화해 에이전트에게 돌려준다. 크롭, 자막, 썸네일은 첫 버전에 없고, Instagram Reels는 앱 심사를 전제로 한 다음 계획이며, TikTok은 확정되지 않았다. 선주문은 $29 일회성으로 출시 후 첫 달을 포함하고, 계속 쓰면 월 $29가 평생 고정되며, 출시 전에는 언제든 전액 환불된다.

## 7. 자체 점검

| 점검 항목 | 결과 |
|---|---|
| 새 숫자나 수익·성과 주장을 추가했는가 | 없음. 가격 $29와 기존 데모 숫자뿐이며, 데모 숫자에는 예시 표기를 붙였다 |
| 출시일이나 심사 통과를 약속했는가 | 없음. Instagram은 "pending app review", TikTok은 "isn't confirmed"로 썼다 |
| 설계에 없는 기능을 약속했는가 | 없음. 규격 확인, 예약 업로드, 재시도, 오류 보고, 성과 반환은 모두 `MVP-DESIGN.md`에 있다 |
| 새로운 가격 조건을 만들었는가 | 없음. 첫 달 포함과 환불은 기존 랜딩, 가격 고정은 CLAUDE.md에 있다. "If you continue"는 일회성 결제를 풀어 쓴 표현이다 |
| 현재형 문장이 작동 중인 기능으로 읽히는가 | 일부 남아 있다. 히어로, 기능 섹션, 가격 카드, 신뢰 문구 네 곳에 출시 전임을 밝혀 보완했다 |

**남는 위험**

- **리텐션:** E25는 리텐션을 약속한다. 설계 87행에 있지만 별도의 YouTube Analytics API가 필요하다. 첫 버전에서 빠지면 E25와 데모 숫자에서도 빼야 한다.
- **경쟁사 비교:** "Postiz and Spoolt schedule posts"는 기존 공식 문구라 유지했다. 두 제품에 파일 확인, 재시도, 성과 반환이 없다는 뜻으로 읽힐 수 있는데, 현재 기능은 확인하지 않았다. 배포 글에 쓰기 전에 확인이 필요하다.
- **"Not another scheduling tool."(741행):** 변환이 빠지면서 근거가 약해졌다. 성과 데이터가 에이전트에게 돌아가는 기능이 사실상 유일한 차별점이므로, 첫 버전에서 이 기능이 빠지면 제목도 바꿔야 한다.
- **"locked for life":** 기존 약속이라 유지했다. 기한 없는 약속이므로 서비스 종료나 해지 후 재가입 때 어떻게 할지는 약관에서 정해야 한다.
