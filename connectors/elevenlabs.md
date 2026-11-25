# ElevenLabs

**Status:** official (ElevenLabs' hosted MCP server). Browser sign-in, no key.
**Server name / URL:** `elevenlabs` / `https://api.elevenlabs.io/v1/mcp`
**Verified:** elevenlabs.io/docs/eleven-agents/operate/hosted-mcp (read 2026-11-04). The old local server (github.com/elevenlabs/elevenlabs-mcp, `uvx elevenlabs-mcp` with an API key) is **archived** and its README says it is "deprecated in favor of the ElevenLabs hosted MCP server". Endpoint answered 401 with OAuth metadata on 2026-11-04.

## What it lets Claude do
ElevenLabs describes the hosted server as a way to "create and manage your agents": list and set up ElevenLabs voice agents, read their conversations and transcripts, and check usage.

**Read this before you promise voiceovers.** The hosted server's page talks about agents, not text-to-speech. Whether it can also make a plain voiceover file has NOT been verified. For voiceovers, music and sound effects inside your videos, the Remotion Superpowers plugin in this kit uses your ElevenLabs API key directly (its own `/setup` asks for it). So:
- Want voice agents managed from chat: connect this.
- Want voiceovers in Remotion videos: install Remotion Superpowers and run its `/setup`.

## What you need
- An ElevenLabs account. Free tier exists; usage beyond it is paid (elevenlabs.io/pricing).

## Connect
Already connected? The scoreboard shows anything named ElevenLabs. A row like `plugin:remotion-superpowers:ElevenLabs` is the plugin's own older local server: it works for voiceovers, it is not this hosted one. Tell the user which one they have.

Follow `_how-sign-in-works.md` with name `elevenlabs` and URL `https://api.elevenlabs.io/v1/mcp`.

## Verify (read-only)
Ask: "List my ElevenLabs agents." A list (even an empty one) back means it works.

## Try these
- "List my ElevenLabs agents and when each one last had a conversation."
- "Show me the transcript of my agent's most recent call."
- "Set up a new voice agent that answers questions about my rental." (Claude shows the setup and waits for your yes.)

## Remove
Path A: + > Connectors > Manage connectors > remove. Path B: `node scripts/register.mjs elevenlabs --remove`.
