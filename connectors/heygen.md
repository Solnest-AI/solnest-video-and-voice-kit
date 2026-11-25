# HeyGen

**Status:** official (HeyGen's remote MCP server). Browser sign-in, no key.
**Server name / URL:** `heygen` / `https://mcp.heygen.com/mcp/v1/` (keep the trailing slash)
**Verified:** developers.heygen.com/mcp/overview and heygen.com/model-context-protocol (read 2026-11-04). HeyGen's own Claude Code line is `claude mcp add --transport http heygen https://mcp.heygen.com/mcp/v1/`. Endpoint answered 401 with OAuth metadata on 2026-11-04.

## What it lets Claude do
Make AI avatar videos from a script, use your own avatar or voice, and translate videos into other languages, all from the chat.

## What you need
- A HeyGen account. HeyGen says the remote MCP uses "OAuth authentication tied to your HeyGen account (Web Plan)". Video generation uses your HeyGen credits or plan minutes.

## Connect
Already connected? The scoreboard shows it as `claude.ai Heygen` or `heygen`. Skip it.

Follow `_how-sign-in-works.md` with name `heygen` and URL `https://mcp.heygen.com/mcp/v1/`.

## Verify (read-only)
Ask: "List my HeyGen avatars." (or "what voices do I have in HeyGen"). Your avatars or voices back means it works. Never test by making a video.

## Try these
- "Show me my HeyGen avatars and voices."
- "Write a 30-second script about our new listing and make it a HeyGen video with my avatar." (Claude shows the script and cost first, then waits for your yes.)
- "Translate my latest HeyGen video into Spanish." (Claude confirms first.)

## Remove
Path A: + > Connectors > Manage connectors > remove. Path B: `node scripts/register.mjs heygen --remove`. Also revoke access in your HeyGen account settings if you want it fully cut.
