# HyperFrames (Claude Code plugin)

**Status:** official open source from HeyGen (Apache-2.0, github.com/heygen-com/hyperframes, about 78k stars, updated 2026-11-04).
**Plugin:** marketplace `heygen-com/hyperframes`, plugin `hyperframes@hyperframes`
**Verified:** README install section ("claude plugin marketplace add heygen-com/hyperframes" then "claude plugin install hyperframes@hyperframes") and `.claude-plugin/marketplace.json`, read 2026-11-04.

## What it lets Claude do
Write videos as HTML and render them to MP4: animated explainers, slideshows, social overlays, shader transitions. Adds `/hyperframes:hyperframes` and friends. Used by hyperframes-pro and skill-video. No account, no key, renders on your own computer.

## What you need
- Node.js 22 or newer and FFmpeg (README: "Requirements: Node.js 22+, FFmpeg"). FFmpeg comes from the media-tools-kit in the Skool classroom, or Mac `brew install ffmpeg`, Windows `winget install --id Gyan.FFmpeg -e`.

## Connect
Already installed? The scoreboard shows `plugin hyperframes@...`. Skip it.

1. Check `node --version` (22+) and `ffmpeg -version`. Missing one: install it, then restart Claude Code.
2. `node scripts/register.mjs hyperframes`
3. Restart Claude Code (batch with the other restarts).

## Verify (read-only)
`node scripts/scoreboard.mjs hyperframes` shows it installed and turned on. After the restart, `/hyperframes:hyperframes` is in the command list.

## Try these
- "/hyperframes:hyperframes make a 15-second vertical intro for my channel with my logo"
- "/hyperframes:slideshow from these 6 listing photos with captions"
- "Render it to MP4." (Rendering runs on your computer and is free.)

## Remove
`node scripts/register.mjs hyperframes --remove`.
