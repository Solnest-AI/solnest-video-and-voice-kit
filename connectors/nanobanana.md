# Nano Banana (Gemini image generation)

**Status:** Google-maintained, not a hosted official MCP product. Google does not run a remote Nano Banana MCP server. The closest official option is the `nanobanana` extension in the `gemini-cli-extensions` GitHub org (org description: "Google Extensions for Gemini CLI"; the org is not GitHub-verified). Its `mcp-server` folder is a standard MCP server that this kit runs inside Claude Code. Needs a Gemini API key, kept in `.env` only.
**Server name:** `nanobanana` (local, runs on your computer)
**Verified:** github.com/gemini-cli-extensions/nanobanana (read 2026-11-04): 1.1k stars, Apache-2.0, release v1.0.12 (2026-03-07), commit `5badc5aa`, server reads `NANOBANANA_API_KEY` and optional `NANOBANANA_MODEL`. Not published to npm, so the kit installs it from that pinned release.

## What it lets Claude do
Tools: `generate_image`, `edit_image`, `restore_image`, `generate_icon`, `generate_pattern`, `generate_story`, `generate_diagram`. Thumbnails, ad creatives, carousel graphics, icons, photo fixes. Images are saved to a `nanobanana-output` folder (the server writes it in the folder Claude Code is working in).

## What you need
- A Google account and a Gemini API key from **aistudio.google.com/apikey**.
- Cost: image generation is billed per image by Google on your AI Studio / Google Cloud billing. Check current prices at ai.google.dev/pricing before heavy use (not verified by this kit).
- Node.js, npm, and git (Claude checks and installs what is missing).
- The kit folder must stay where it is after setup.

## Connect
Already connected? The scoreboard shows it as `nanobanana`. Skip it.

1. Claude runs `node scripts/install-nanobanana.mjs` (downloads the pinned release into `vendor/`, builds it; about a minute).
2. Claude runs `node scripts/open-env.mjs`. Your `.env` opens.
3. Get the key: aistudio.google.com/apikey > **Create API key**. Copy it, paste it after `GEMINI_API_KEY=`, save, tell Claude "saved". Never in the chat.
4. Optional: `NANOBANANA_MODEL=gemini-3-pro-image-preview` for the Pro model. Blank uses the default (Nano Banana 2, `gemini-3.1-flash-image-preview`, per the repo).
5. Claude tests the key: `node scripts/test-key.mjs nanobanana` (lists models, generates nothing, costs nothing).
6. Claude registers it: `node scripts/register.mjs nanobanana`.
7. Restart Claude Code (batch with the other restarts).

## Verify (read-only)
After the restart, ask: "Do you have the nanobanana tools? List them, do not generate anything." Seeing `generate_image` and friends means it works. The first real image is your call, since it costs a few cents.

## Try these
- "Generate a YouTube thumbnail: me pointing at a laptop, bold text 'AI DID THIS', bright yellow background."
- "Edit photo.jpg: remove the background and make it a clean white studio shot."
- "Make 4 icon options for my app, flat style, teal and white."

## Remove
`node scripts/register.mjs nanobanana --remove`, delete the `vendor/nanobanana` folder, clear `GEMINI_API_KEY=` in `.env`, and delete the key at aistudio.google.com/apikey.
