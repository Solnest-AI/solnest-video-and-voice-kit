# Remotion Superpowers (Claude Code plugin)

**Status:** community, open source (by Dojo Coding, MIT, about 157 GitHub stars, updated 2026-10-29). Not made by Remotion or by Solnest AI.
**Plugin:** marketplace `DojoCodingLabs/remotion-superpowers`, plugin `remotion-superpowers@remotion-superpowers`
**Verified:** `gh repo view DojoCodingLabs/remotion-superpowers` and its `.claude-plugin/marketplace.json` (marketplace and plugin both named `remotion-superpowers`), README install lines, read 2026-11-04.

## What it lets Claude do
Make real videos in code with Remotion: voiceovers, music and sound effects (ElevenLabs), stock footage (Pexels), AI images and clips (Kie), TikTok-style captions, transitions, and an AI review pass. Adds `/create-video`, `/create-short`, `/add-captions`, `/add-voiceover` and more. Used by remotion-loaded and skill-video.

## What you need
- Node.js 22.18 or newer (the plugin's README). Check with `node --version`.
- Optional keys, asked for by the plugin's own `/setup`, not by this kit: ElevenLabs (free tier), Kie (paid), TwelveLabs (free tier), Pexels (free). Those keys belong to the plugin, so this kit does not store them.

## Connect
Already installed? The scoreboard shows `plugin remotion-superpowers@...`. Skip it.

1. `node --version`. Under 22.18: Mac `brew install node` (or nodejs.org LTS), Windows `winget install OpenJS.NodeJS.LTS`, then restart Claude Code.
2. `node scripts/register.mjs remotion` (adds the marketplace and installs the plugin).
3. Restart Claude Code (batch with the other restarts).
4. After the restart, tell the user to run `/remotion-superpowers:setup`. It checks dependencies and asks for its own keys. Keys still never go in the chat: if it asks for one in chat, tell them to put it where the plugin's setup says instead.

## Verify (read-only)
`node scripts/scoreboard.mjs remotion` shows it installed and turned on, and the `/remotion-superpowers:...` commands appear after a restart.

## Try these
- "/remotion-superpowers:create-short about 3 mistakes new Airbnb hosts make"
- "/remotion-superpowers:add-captions to my latest render"
- "/remotion-superpowers:find-footage of a mountain cabin at sunset"

## Remove
`node scripts/register.mjs remotion --remove` (runs `claude plugin uninstall remotion-superpowers@remotion-superpowers`).
