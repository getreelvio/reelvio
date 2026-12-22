# Reelvio distribution drafts

- **Model:** claude-opus-5-6 (Opus 5.6)
- **Effort level:** high (as set in the task brief)
- **Date:** 2026-12-22
- **Status: drafts only. Nothing here has been posted, submitted, or scheduled anywhere.** Posting needs the owner's approval.

## What is live and what is planned

Every draft below follows this table. If the table changes, update the drafts before posting.

| Item | Status on 2026-12-22 |
|---|---|
| Landing page, https://reelvio.io | Live |
| Waitlist, https://tally.so/r/Eq0zzX | Live |
| Early-access preorder, $29 one-time | Live |
| MCP endpoint, https://reelvio.io/mcp | Live, but a stub: it lists three tools, and each call returns waitlist information |
| Conversion, scheduled upload, performance collection | Planned, not built |
| Channel connection (OAuth), API keys, REST API, CLI | Planned, not built |
| Platform app reviews | Open, none passed |

## Resolve before posting anything

1. **Preorder wording.** The brief says "$29 one-time". The landing page says both "Pre-order early access — $29" and "$29/mo, locked for life". Settle on one sentence that says what the $29 buys and what is charged later.
2. **Conversion scope.** The landing page promises 9:16, 1:1 and 16:9 versions, burned-in captions and thumbnails. The revised MVP design drops conversion from the first version and only checks specs before uploading. The drafts disclose this; the landing page does not.
3. **Platform scope.** The landing page shows three platforms. The MVP design starts with YouTube only and marks TikTok as uncertain.
4. **Landing demo numbers.** The demo shows "12,408 views · 71% retention" without calling it an example. Label it as illustrative.
5. **"The pipeline we use ourselves."** This line is on the landing page and in the README, but the hosted pipeline is not built. Reword it or remove it.
6. **Endpoint check.** Confirm that https://reelvio.io/mcp still responds on the day of each post.

---

## 1. Show HN

**Title** (74 characters)

> Show HN: Reelvio – An MCP endpoint for publishing agent-made videos (stub)

**Body**

> I'm working on Reelvio, a hosted service that an AI agent calls after it has finished making a short video. The agent submits the file, and the service handles the rest: preparing it for each platform, uploading on schedule to YouTube Shorts, Instagram Reels and TikTok, and returning performance data to the agent.
>
> It's pre-launch, and the upload pipeline isn't built yet. What exists today is a landing page, a waitlist, a paid early-access preorder ($29 one-time), and an MCP endpoint at https://reelvio.io/mcp. A GET returns a JSON status. Over MCP it lists three tools, and calling any of them returns waitlist information. I put the interface up first because I want to find out whether it's the right one.
>
> The tools:
>
> - submit_video: video URL, target platforms, title, description, publish time
> - get_performance: takes a submission ID
> - list_channels: the accounts you have connected
>
> Reelvio doesn't generate video, and it doesn't run or pay for a model. Your agent does the creative work under your own subscription.
>
> Scheduling tools already exist. The part I care about is what surrounds the post, especially getting results back in a form the agent can use when it makes the next video.
>
> What I don't know yet:
>
> - Platform app review. Publishing for other people means going through each platform's review or verification process, and I haven't passed any. YouTube is planned first. TikTok is the one I'm least sure about.
> - Conversion. If agents already output 9:16 files, the first version may only need to check specs and pass the file through.
> - Feedback data. Views and likes may be too thin to improve the next video. Retention is probably more useful, but it needs a separate API and additional permissions.
> - Job control. Long-running, scheduled work probably needs status, cancel and an idempotency key. None of those are in the current interface.
>
> If you've built agent tools around slow, scheduled or irreversible actions, I'd like to hear what you would change here.
>
> https://reelvio.io

**Where and when:** Hacker News, in the launch push after 2027-01-12, and ideally once one real YouTube upload works end to end. The maker should be free to answer comments for several hours.

**Risk to watch:** Show HN is meant for things people can try, and sign-up pages are off-topic. A stub that returns waitlist text may be flagged. If uploads still don't work by then, use a regular Ask HN post instead, for example: "Ask HN: How should an agent tool handle scheduled, irreversible actions?" Check the current HN guidelines first, and rewrite the text in the maker's own words, because HN readers react badly to AI-written posts.

---

## 2. Product Hunt

**Tagline** (45 characters)

> Your agent makes the video. Reelvio ships it.

**Description**

> A hosted service your AI agent calls to publish finished short videos. Planned: per-platform prep, scheduled uploads to Shorts, Reels and TikTok, and performance data back to the agent. Pre-launch: the waitlist and an MCP preview endpoint are live.

**First comment from the maker**

> Hi Product Hunt, I'm the solo developer behind Reelvio.
>
> AI agents can already write, voice and render a short video. Someone still has to prepare the file for each platform, upload it on time, and check how it did. Reelvio is meant to be the service your agent calls for that part.
>
> Here is where it stands.
>
> **Live now:** the landing page, the waitlist, a $29 one-time early-access preorder, and an MCP endpoint that shows the planned tools. Calling a tool returns waitlist information.
>
> **Not built yet:** the upload pipeline, including channel connections, scheduling and performance reports. YouTube is planned first. Instagram and TikTok depend on their app review processes, so I'm not promising dates for them.
>
> **Not part of the product:** making videos. Your agent does that under your own subscription, and Reelvio doesn't cover your model costs.
>
> The question that would help me most: once your agent finishes a video, what do you still do by hand?
>
> Waitlist: https://tally.so/r/Eq0zzX

**Where and when:** Product Hunt, after 2027-01-12 at the earliest. It works better as a launch once at least one platform uploads for real. Before that, use the copy for a pre-launch page if Product Hunt offers one.

**Risk to watch:** Visitors expect a product they can use that day. Launching with a waitlist could use up the main launch moment and draw "nothing to try" comments. Keep the "Not built yet" paragraph if the copy is shortened.

---

## 3. Indie Hackers

**Title**

> I'm testing demand for a service whose user is an AI agent, before building it

**Body**

> I'm validating Reelvio, a hosted service that AI agents call to publish finished short videos. A person pays for it, but the agent is the one using it.
>
> The idea: your agent makes a video and submits it. Reelvio prepares it for each platform, uploads it on schedule to YouTube Shorts, Instagram Reels and TikTok, and gives the performance data back to the agent. It doesn't make videos, and it doesn't pay for your model usage.
>
> **What exists today**
>
> - A landing page
> - A waitlist
> - A $29 one-time early-access preorder
> - An MCP endpoint that responds and lists the planned tools, but only returns waitlist information when they're called
>
> **What doesn't exist:** the upload pipeline. I'm holding off on building it until I know whether anyone wants it.
>
> **The rule I set in advance**
>
> The test runs from December 22 to January 18. If I reach 30 waitlist signups or 5 preorders, I build it. If I reach neither, I stop. I wrote this down before the test began so that I couldn't move the bar afterwards.
>
> The two numbers don't mean the same thing. Joining a waitlist costs nothing, so I'll trust a preorder far more than a signup.
>
> **What feels different about selling to agents**
>
> - The tool description matters as much as the landing page, because the agent reads it to decide what to call.
> - There may be very little interface to show, which makes the product harder to demo.
> - The buyer and the user are different. I have to convince a person to pay for something they may rarely look at.
>
> **What could stop it even if people want it**
>
> Each platform has its own app review or verification process, and I haven't passed any of them. YouTube is planned first, with the others to follow if review allows. I can write the code on my own schedule, but I can't control the reviews.
>
> If you've sold something that is mostly used through an API or by an agent, what convinced you the demand was real?
>
> https://reelvio.io

**Where and when:** Indie Hackers, around 2027-01-12 or 13. That fits the planned launch push and leaves several days before the 2027-01-19 decision. A follow-up with the real result, pass or fail, would make a natural second post.

**Risk to watch:** Publishing the threshold commits the owner to it in public, and a miss will be visible. It may also prompt sympathy signups that inflate the waitlist. To avoid that, leave out the two figures and say "a fixed threshold I set in advance". The figures come from CLAUDE.md. No current counts are included, and none should be added without checking the real data.

---

## 4. Developer community (Claude Code / MCP, Discord or Reddit)

**Title** (Reddit only)

> Feedback wanted on a small MCP tool design: submitting finished videos for scheduled publishing

**Body**

> I'm designing a hosted MCP server called Reelvio and would like feedback on the tools before I build the backend.
>
> The use case: your agent has finished a short video and needs it published to YouTube Shorts, Instagram Reels or TikTok at a set time. Later, it needs to know how the video performed.
>
> - `submit_video`: takes `video_url` and `platforms`, plus optional `title`, `description` and `scheduled_at`
> - `get_performance`: takes the `submission_id` and is meant to return the video's metrics
> - `list_channels`: is meant to return the accounts you've connected
>
> **Current state:** the endpoint at https://reelvio.io/mcp is live, and you can inspect the tool schemas. It's a stub, so every call returns waitlist information. Nothing gets uploaded, and there are no accounts to connect yet.
>
> To look at it in Claude Code:
>
> ```
> claude mcp add --transport http reelvio https://reelvio.io/mcp
> ```
>
> Three things I'm unsure about:
>
> 1. Is a video URL enough, or would you want the tool to return a signed upload URL for local files?
> 2. For scheduled jobs, would you add separate status and cancel tools, or put the status in an existing response?
> 3. Publishing is hard to undo. Should the server require a confirmation step, or leave that to the client's permission prompt?
>
> I'm the developer, and there is a waitlist on the site, but design criticism is more useful to me right now.

**Where and when:** Claude Code and MCP communities on Discord or Reddit. This one can go out first, during the first two weeks of validation, because it asks for design feedback and the stub is enough to support that. Post to one community at a time and adjust the text to each one. Avoid 2027-01-06 to 01-11, when nobody will be available to reply.

**Risk to watch:** It may be removed as self-promotion. Read each community's rules first, use the showcase or feedback channel if there is one, and keep the disclosure in the last line. Don't add the preorder link.

---

## Suggested order

| Order | Channel | Timing | Condition |
|---|---|---|---|
| 1 | Developer community | From late December, outside 01-06 to 01-11 | Endpoint responds; community rules checked |
| 2 | Indie Hackers | Around 01-12 or 13 | Preorder wording settled |
| 3 | Show HN | After 01-12 | A real upload works; otherwise use Ask HN |
| 4 | Product Hunt | After 01-12 | Preferably at least one platform working |

If the decision on 2027-01-19 is to stop, cancel whatever has not been posted.

**Tracking:** the links above are plain. Add UTM parameters to the reelvio.io links where the community allows them, but note that a search of the site's HTML found no analytics script, so nothing on the page would record them today. The waitlist form already asks where people came from.
