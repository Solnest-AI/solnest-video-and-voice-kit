# Descript

**Status:** official (Descript's own connector, in Anthropic's connector directory, backed by Descript's hosted MCP server). Browser sign-in, no key.
**Server name / URL:** `descript` / `https://api.descript.com/v2/mcp`
**Verified:** help.descript.com/api-and-mcp/mcp, /mcp-claude and /mcp-custom (read 2026-11-04). The custom page gives the server URL above for "Claude Code and other MCP-compatible assistants". Endpoint answered 401 with OAuth metadata on 2026-11-04.

## What it lets Claude do
Edit video and audio in Descript by asking: import media, remove filler words, trim, add captions, export a transcript or an SRT, export a timeline for Premiere or DaVinci Resolve, and publish a share link. Descript's built-in AI editor (Underlord) does the editing.

## What you need
- A Descript account. Edits and AI actions use your Descript plan's allowances.

## Connect
Already connected? The scoreboard shows it as `claude.ai Descript` or `descript`. Skip it.

Easiest in the desktop app: + > Connectors > Browse connectors, search **Descript**, click it, sign in. Or follow `_how-sign-in-works.md` with name `descript` and URL `https://api.descript.com/v2/mcp`.

## Verify (read-only)
Ask: "List my 5 most recent Descript projects." Your projects back means it works.

## Try these
- "List my Descript projects from this week."
- "Export the transcript of my latest Descript project as an SRT file."
- "In my latest project, remove filler words and add captions." (Claude confirms before editing.)

## Remove
Path A: + > Connectors > Manage connectors > remove. Path B: `node scripts/register.mjs descript --remove`.
