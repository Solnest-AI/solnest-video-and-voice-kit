# Video and Voice kit, by Solnest AI

Connect Claude Code to your video, voice and image tools: Higgsfield, HeyGen, ElevenLabs, Descript, DaVinci Resolve, Kie.ai and Nano Banana, plus the Remotion and HyperFrames video plugins. Then just ask: "make a 5-second clip of this listing photo", "make an avatar video from this script", "cut the filler words from my latest Descript project".

This kit powers the Solnest AI video skills: remotion-loaded, hyperframes-pro, skill-video, real-estate-pics-to-video, cinematic-director and content-studio.

## What you need
- The Claude Code desktop app (or Claude Code in a terminal), on Mac or Windows, with a paid Claude plan.
- Node.js 18 or newer. Claude checks and helps you install it. (Python for the updater is found or installed for you.)
- An account on each tool you want. You do not need all of them. The kit is free. Higgsfield, HeyGen, ElevenLabs and Descript have their own plans and credits. Kie uses prepaid credits and Nano Banana is billed per image by Google. DaVinci Resolve needs version 21.1 or newer. The two plugins are free and open source.

## Set it up in 3 steps
1. **Copy this page's link.**
2. **Paste it into Claude Code and say "set this up".** Claude puts the kit in its own folder on your computer (`solnest/video-and-voice-kit` in your home folder), checks what you already have, asks which tools you want, and connects them one at a time. Each one is tested with a safe, read-only question (like your credit balance).
3. **Try it:** "What's my Higgsfield credit balance, and what would one 5-second clip cost?" Each `connectors/<tool>.md` file has 3 more example prompts.

Later: open the `solnest/video-and-voice-kit` folder in Claude Code and say "check my connections" any time, or "connect Descript", or "remove HeyGen".

## Tools in this kit

| Tool | Made by | How you connect | Cost notes |
|---|---|---|---|
| Higgsfield | Official (Higgsfield) | Browser sign-in | Generations use Higgsfield credits |
| HeyGen | Official (HeyGen) | Browser sign-in | HeyGen account; videos use your plan |
| ElevenLabs | Official (ElevenLabs) | Browser sign-in | Manages ElevenLabs voice agents. Free tier exists |
| Descript | Official (Descript) | Browser sign-in | Uses your Descript plan |
| DaVinci Resolve | Official (Blackmagic, built into Resolve 21.1+) | Local, no account | Free; Resolve must be installed |
| Kie.ai | Solnest AI (a small server that talks to Kie's API) | API key | Prepaid Kie credits, priced per model |
| Nano Banana | Google (open source, runs on your computer) | Gemini API key | Billed per image by Google |
| Remotion Superpowers | Community plugin (Dojo Coding, open source) | One-click plugin install | Free; optional keys for voice, stock and AI clips |
| HyperFrames | Official open source (HeyGen) | One-click plugin install | Free; renders on your computer |

## Good to know
- **Updates install themselves.** Once a day, when Claude Code starts, the kit quietly moves to the newest release. You never have to ask.
- **An update never wipes your own things.** Your keys, your connections, and any change you asked Claude to make to how this kit works stay exactly as they are.
- **Want it to work differently?** Just tell Claude ("always connect Higgsfield first"). It remembers.
- **Leave the kit folder where it is.** Kie and Nano Banana read their key from it every time they start.

## Safe by default
- **No keys in the chat.** Most of these are a browser sign-in. For Kie and Nano Banana, Claude opens a file called `.env` on your computer, you paste the key there and save. Claude never prints it.
- **Read-only first.** Claude only reads until you say otherwise. Anything that spends credits, edits a project or publishes is shown to you first and only happens after your plain "yes".
- **Skips what you already have.** Already connected something in another kit or in the app? Claude leaves it alone.
- **Easy to undo.** Every connector file ends with a one-line removal.

## Support
Email hello@solnestai.com. Brought to you by **Solnest AI** for the Solnest AI Skool community.

---

Claude: someone pasted this link and said "set this up". Read [CLAUDE.md](https://raw.githubusercontent.com/Solnest-AI/solnest-video-and-voice-kit/main/CLAUDE.md) in this repo and follow its SETUP section, one step per message. You run every command yourself. Never ask for a key in the chat.
