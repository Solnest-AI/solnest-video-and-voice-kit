# Kie.ai

**Status:** no official MCP from Kie. This kit ships a small Python server (`servers/kie`, made by Solnest AI) that talks to Kie's API. Needs an API key, kept in `.env` only.
**Server name:** `kie`
**Verified:** docs.kie.ai quickstart and API key pages, kie.ai FAQ (read 2026-09-21). The key test calls `GET https://api.kie.ai/api/v1/chat/credit`, which reads your balance and generates nothing.

## What it lets Claude do
One account, one key, many image and video models (Nano Banana, GPT Image, Kling, Veo, Seedance and more). The video skills can generate images and clips through it.

## What you need
- A Kie account at https://kie.ai/api-key (sign in with Google or Microsoft). Prepaid credits, no subscription. Kie said new users get 80 free credits and that failed tasks are not charged (Sept 2026). Every image or clip spends credits, priced per model.
- uv (installs Python for the server). Claude checks it: `uv --version`. Missing on Mac: `brew install uv`, or `curl -LsSf https://astral.sh/uv/install.sh | sh`. Missing on Windows: `winget install --id astral-sh.uv`. Then quit and reopen Claude Code.

## Connect
Already connected? The scoreboard shows it as `kie`. Skip it.

1. Claude runs `node scripts/open-env.mjs`. Your `.env` opens.
2. Go to https://kie.ai/api-key, **Create New Key**, name it `Claude`. Leave **IP Whitelist** empty (a whitelisted key breaks the moment your internet changes). Copy it now.
3. Paste it after `KIE_API_KEY=` in the open `.env`, save, say "saved". Never in the chat.
4. Claude runs `node scripts/test-key.mjs kie`. Kie answers "200 OK" even for a bad key; the script reads the real answer inside, so trust its OK or FAIL.
5. Claude runs `node scripts/install-kie.mjs` (builds `servers/kie/.venv`, about a minute).
6. Claude runs `node scripts/register.mjs kie`. Claude Code starts `scripts/run-mcp.mjs`, which reads `.env` and starts the Kie server with the key in its environment only.
7. Restart Claude Code (batch with the other restarts).

## Verify (read-only)
Ask: "What is my Kie credit balance?" A number back means it works. Generating anything costs credits, so the first real image is your call (plain yes).

## Try these
- "How many Kie credits do I have left?"
- "List the Kie models you know about."
- "Make a 9:16 image of a sunlit cabin with Nano Banana Pro." (Claude says the model and asks first.)

## Good to know
- Kie publishes a "Claude Code integration guide" that swaps Claude itself for Kie's proxy (`ANTHROPIC_BASE_URL`). That is not an MCP server. Skip it.
- Models come and go on Kie. The built-in list is frozen on the kit's build day; any current slug from docs.kie.ai also works.
- The Remotion Superpowers plugin can also use a Kie key. It asks for its own copy in its `/setup`.

## Remove
`node scripts/register.mjs kie --remove`, delete `servers/kie/.venv`, clear the line in `.env`, delete the key at kie.ai/api-key.
