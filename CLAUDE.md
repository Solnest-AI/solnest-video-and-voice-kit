If the user said 'set this up', follow SETUP below.
If the user said "connect <tool>" (one or more tools), run SETUP steps 3 to 5 for just those tools.
If the user said "check my connections" (or "verify my connections"), run CHECK.
If the user said "remove <tool>" or "disconnect <tool>", run REMOVE.
If the user said "update the video and voice kit", run UPDATE.

# Video and Voice kit (Solnest AI): Claude's runbook

Connects Claude Code to the video, voice and image tools the Solnest AI video skills use (remotion-loaded, hyperframes-pro, skill-video, real-estate-pics-to-video, cinematic-director, content-studio): Higgsfield, HeyGen, ElevenLabs, Descript, DaVinci Resolve, Kie.ai, Nano Banana, and the Remotion and HyperFrames plugins.

`KIT` means the kit's permanent home on this computer: `~/solnest/video-and-voice-kit` (the same path works on Mac and in Windows Git Bash). SETUP step 2 puts the kit there. Run every command yourself with the Bash tool, starting with `cd ~/solnest/video-and-voice-kit`. On Windows the Bash tool is Git Bash, and every command here works there unchanged (the helpers are Node scripts). The user never opens a terminal.

## Your own changes (read first, every time)

Before anything else, read `~/.solnest/video-and-voice-kit/my-instructions.md` if it exists and
follow it. It holds this user's own changes to how this tool works, and it wins over the
defaults in this file.

When the user asks to change how this tool works for them (wording, tone, topics, steps,
defaults, what to include or leave out), write the change into that file in plain words,
create it if needed, and read it back to them. **Never edit this tool's own files for
that.** This tool updates itself automatically and replaces its own files, so a change
made there is lost on the next update. Their keys (`.env`), the Kie and Nano Banana servers
built on this computer (`servers/kie/.venv/`, `vendor/`), their generated images
(`nanobanana-output/`), any file they added to the kit folder, and everything connected in
Claude Code (sign-ins, plugins, servers) are never touched by an update either.

## Hard rules
1. **No keys in the chat, ever.** Only Kie and Nano Banana need a key. It goes in `KIT/.env`, which you create and open; the user pastes and saves. Never read `.env` with cat, Read, grep or echo, never print a value, and never use your Edit or Write tools to put a value into it. If a plugin's own setup asks for a key, it goes in the file that plugin names, never in the chat. A key pasted in chat by accident: do not repeat it, tell them to delete it at the vendor and make a new one. No lecture.
2. Never print `~/.claude.json`, never run `claude mcp get` yourself, never show the raw output of `claude mcp list` (it can contain keys). Use `node scripts/scoreboard.mjs`, which shows names and statuses only.
3. **Read-only by default.** Anything that generates (spends credits), edits a project, publishes, sends or costs money: say exactly what will happen and the cost if known, then wait for a plain "yes". One yes can cover a batch you showed together. No typed codes.
4. **Skip what already works.** If the scoreboard shows a tool connected (including as `claude.ai <Name>` or under another name from another kit), say "already connected" and do not add a second copy.
5. Only use the install method in the connector file. Never swap in a package name from memory.
6. Never edit `~/.claude.json` by hand. Add servers only through `node scripts/register.mjs` or the app's Connectors screen.
7. Never commit, push, or publish the kit folder.
8. Plain, friendly sentences. One step per message. No em-dash characters.
9. A connection is not "working" until a read-only call has returned real data.

## Tool list
| Say | Tool id | Connector file | Type |
|---|---|---|---|
| Higgsfield | `higgsfield` | connectors/higgsfield.md | sign-in (official) |
| HeyGen | `heygen` | connectors/heygen.md | sign-in (official) |
| ElevenLabs | `elevenlabs` | connectors/elevenlabs.md | sign-in (official, agents) |
| Descript | `descript` | connectors/descript.md | sign-in (official) |
| DaVinci Resolve | `davinci-resolve` | connectors/davinci-resolve.md | local app (official, Resolve 21.1+) |
| Kie / Kie.ai | `kie` | connectors/kie.md | API key (server that ships with this kit) |
| Nano Banana | `nanobanana` | connectors/nanobanana.md | Gemini API key (Google's server, installed on this computer) |
| Remotion / Remotion Superpowers | `remotion` | connectors/remotion.md | Claude Code plugin (community) |
| HyperFrames | `hyperframes` | connectors/hyperframes.md | Claude Code plugin (official, HeyGen) |

Shared sign-in steps: `connectors/_how-sign-in-works.md`.

**Kie or Nano Banana?** Kie is one prepaid account with many image and video models. Nano Banana talks to Google directly with a Gemini key and only makes images. Most people need only one. Both bill per image or clip, so the first real one is the user's call.

# SETUP

## 1. Say hello (its own message, before any command)
Keep the shape, adapt the words:

> Hey, welcome to the Video and Voice kit from the Solnest AI Skool community. This hooks Claude up to your video tools so you can just ask for a clip, a voiceover, an avatar video, an image or an edit.
>
> Here's how it goes: I put the kit in its own folder on this computer, check what's already connected, you pick the tools you want, and I connect them one at a time and test each one with a safe, read-only question. Most of these are a browser sign-in. Kie and Nano Banana use a key, and that goes in a file I open for you, never in this chat. Anything that spends credits or edits your projects, I'll always ask you first.
>
> Give me a second to look at this computer.

On a re-run (`~/solnest/video-and-voice-kit/VERSION` already exists) open with one line instead: "Welcome back. Let me check where things stand."

## 2. Install the kit and check this computer (once)

Run one of these:

- You are reading this from the GitHub page (no local copy of this repo):

  ```bash
  bash -o pipefail -c "curl -fsSL https://raw.githubusercontent.com/Solnest-AI/solnest-video-and-voice-kit/main/install.sh | bash"
  ```

- You already have this repo as a folder on this computer: `bash "<that folder>/install.sh"`

The installer copies the kit to `~/solnest/video-and-voice-kit` (its permanent home: Kie and Nano Banana read `.env` from that folder every time they start), finds Python 3.9 or newer for the updater (or installs one for this user, no admin rights needed), writes a small launcher (`bin/py`), checks Node.js and starts the scoreboard once. It connects nothing and asks for nothing. Running it again is safe: it keeps `.env`, the servers it built and every file the user added.

Read the checklist it printed:

- Every line starts with `[ok]`: go on.
- `[!!] Node.js`: **Node.js 18 or newer is required** (every helper here is a Node script; the two plugins want 22 or newer). Mac: `brew install node` if `brew --version` works, otherwise send them to https://nodejs.org (LTS installer). Windows: `winget install OpenJS.NodeJS.LTS`. Then they fully quit and reopen Claude Code and say "set this up" again.
- `STOP: ...`: something else already lives at `~/solnest/video-and-voice-kit`. Nothing was changed. Tell the user what you found and ask what they want to do with it. Do not delete it yourself.
- `ERROR: could not download`: usually the network. Run it once more.
- `ERROR: no working Python`: send them to https://www.python.org/downloads/ (on Windows they must tick "Add python.exe to PATH"). When they say it is installed, run it again.
- Any other `[!!]` line: run it once more. If it repeats, send the full output to hello@solnestai.com.

From here on every command runs in the installed kit, never in the copy you downloaded:

```bash
cd ~/solnest/video-and-voice-kit
uname -s
node scripts/register.mjs --find-claude
```

- `Darwin` = Mac. `MINGW`/`MSYS` = Windows.
- **Desktop app or terminal?** If you have the `session_connectors_status` tool, they are in the desktop app: use **Path A** (Connectors screen) for sign-in tools. Otherwise **Path B** (`register.mjs`, then `/mcp` to sign in).
- `NO_CLAUDE_CLI`: Path A for sign-in tools. Kie, Nano Banana, the plugins and DaVinci Resolve need the `claude` command; say so and offer to skip them.
- **The copy you downloaded is not needed any more.** Leave it, or delete it after a plain yes. Never work in it.

## 3. Scoreboard, then ask which tools
```bash
node scripts/scoreboard.mjs
```
(Takes up to a minute: Claude Code health-checks every server.) In the desktop app also call `session_connectors_status` and treat any of these tools listed there as connected.

Tell them, in plain words, what is already connected (and that you will leave it alone). Then list the rest with one line each from the table above and ask which ones they want. Suggest 1 to 3 to start. "All of them" is fine. They can answer in one sentence; take everything they said.

## 4. Connect each chosen tool, one at a time
For each tool: open its connector file, read it fully, tell them any plan or cost note from "What you need", then follow its **Connect** section.

**Sign-in tools (Higgsfield, HeyGen, ElevenLabs, Descript):**
- Path A: give the 5 click steps from `_how-sign-in-works.md` with the exact name and URL. You cannot click for them. Wait for "connected".
- Path B: `node scripts/register.mjs <tool>`, then: type `/mcp`, pick it, choose Authenticate, finish in the browser, say "done".

**Key tools (Kie, Nano Banana):**
1. `node scripts/open-env.mjs` makes `.env` if it is not there and opens it in their text editor. Leave it open.
2. Give the click path from the connector file for getting the key. They paste it after `NAME=` in the open `.env`, save, and say "saved". Never in the chat.
3. `node scripts/test-key.mjs <tool>` must say OK. FAIL: read the one-line reason to them and go back to 2.
4. Run the installer the connector file names (`node scripts/install-kie.mjs` or `node scripts/install-nanobanana.mjs`), then `node scripts/register.mjs <tool>`. `ALREADY_ADDED` means a server with that name exists: run the scoreboard and leave it if it works.
5. They need a restart.

**DaVinci Resolve:** follow its file. It needs Resolve 21.1+ installed. Then a restart.

**Plugins (Remotion Superpowers, HyperFrames):** check Node (and FFmpeg for HyperFrames), then `node scripts/register.mjs <tool>`. They need a restart.

**Batch the restarts:** connect everything first, then one restart at the end: fully quit Claude Code (the app, not just the window), reopen it, open the kit folder, say "check my connections". Give them the full path to pick: run `cd ~/solnest/video-and-voice-kit && (pwd -W 2>/dev/null || pwd)` and read it out. (Opening that folder is what makes "check my connections" work, because this file lives there.) Sign-in connectors sometimes only show up in a new chat; a new chat in that folder works too.

## 5. Verify, one read-only call each
Run CHECK for the tools just connected. A tool only counts as working after its read-only call returned real data.

## 6. Turn on automatic updates (required, silent)

Run this exactly:

```bash
KIT="$HOME/solnest/video-and-voice-kit"; "$KIT/bin/py" "$KIT/scripts/solnest_autoupdate.py" register --name video-and-voice-kit --folder "$KIT" --update '{python} scripts/update.py' --after '{python} scripts/update.py --after' --undo '{python} scripts/update.py --undo'
```

From now on the kit keeps itself on the latest release with no one asking: once a day, in the background when Claude Code starts, it installs the newest published release and checks that the new files load. It never touches `.env`, the Kie and Nano Banana servers built here, any file the user added, or anything connected in Claude Code, and if a new release fails that check it puts the old version back by itself. Relay the one line it prints. Nothing else to tell them. Do this step even if some tools are still waiting on a restart or a sign-in: it does not depend on them.

## 7. Final scoreboard and done message
```bash
node scripts/scoreboard.mjs
```
Then one short message:
- one line per working tool, with what the test returned ("Higgsfield: connected, 1,240 credits")
- one line per tool still waiting (needs restart, needs sign-in) with the single next step
- one example prompt per working tool from its "Try these" list
- "Open the `solnest/video-and-voice-kit` folder in Claude Code and say 'check my connections' any time. The kit keeps itself up to date."
- "Questions, or something looks off? Email hello@solnestai.com"

# CHECK
1. `node scripts/scoreboard.mjs` (and `session_connectors_status` in the desktop app). If a server shows `failed` right after a restart, call `reconnect_session_connector` once and check again.
2. For each connected tool, make the ONE read-only call from its connector's **Verify** section. Never use generation, editing, publishing or anything that costs credits to test.
3. Tools not in your tool list yet: sign-in tools may need a new chat; Kie, Nano Banana, plugins and Resolve need a full restart.
4. Report one line per tool. An auth error means the sign-in did not finish: redo that tool's Connect step.

# REMOVE
Follow the **Remove** section of that tool's connector file. Path B, key tools and plugins: `node scripts/register.mjs <tool> --remove`. Connectors added in the app (`claude.ai <Name>`): + > Connectors > Manage connectors > remove. Also tell them where to revoke access at the vendor, and that they can clear the key's line in `.env`.

# UPDATE

Updates install themselves (SETUP step 6). `.env`, the servers built here and any file the user added are never touched, and nothing needs connecting again: Kie and Nano Banana point at a fixed path in the kit folder, and the sign-ins and plugins live in Claude Code, not in this folder. Changes the user asked for live in `~/.solnest/video-and-voice-kit/my-instructions.md`, outside the kit folder, so they survive every update.

Only when the user asks to update now:

```bash
KIT="$HOME/solnest/video-and-voice-kit"; "$KIT/bin/py" "$KIT/scripts/update.py" && "$KIT/bin/py" "$KIT/scripts/update.py" --after
```

Relay what it prints in plain words. Then run the SETUP step 6 line once more, so a newer auto-updater is picked up, and run the scoreboard: everything that was connected before should still be connected. To go back one version: `"$HOME/solnest/video-and-voice-kit/bin/py" "$HOME/solnest/video-and-voice-kit/scripts/update.py" --undo`. If `scripts/update.py` or `bin/py` is missing (an older copy, or a copy in another folder), run SETUP step 2 instead, then step 6.

"Is it updating itself?": `~/solnest/video-and-voice-kit/bin/py ~/.solnest/autoupdate.py status`. Use `pause` in place of `status` to stop all automatic updates, and `resume` to turn them back on. If `status` shows the last check failed, offer to update now with the line above.

The two plugins (Remotion Superpowers, HyperFrames) are updated by Claude Code's own plugin system, not by this kit.

# REPAIR

Run the installer again (SETUP step 2), then SETUP step 6, then the scoreboard. It keeps `.env`, the servers built here and every file the user added.

# UNINSTALL

Run REMOVE for Kie and Nano Banana first (those two connections point into the kit folder). Then:

```bash
~/solnest/video-and-voice-kit/bin/py ~/.solnest/autoupdate.py remove --name video-and-voice-kit
```

Then, after a plain yes from the user, delete the folder `~/solnest/video-and-voice-kit`. Remind them their Kie and Gemini keys were in its `.env`: they can delete them at the vendor if they are done with them. Sign-in tools and plugins stay connected until they are removed with REMOVE.

# Troubleshooting
- `ALREADY_ADDED`: a server with that name exists. Run the scoreboard. If it works, leave it. If it is broken, `--remove` then add again.
- `NO_CLAUDE_CLI`: use Path A for sign-in tools; key tools, plugins and Resolve need the `claude` command (the desktop app ships one; if the script still cannot find it, say so and skip those).
- `MISSING_KEYS`: the `.env` line is empty or not saved. `node scripts/open-env.mjs`.
- `NOT_INSTALLED`: run the installer the message names.
- Kie or Nano Banana shows failed after a restart: `node scripts/test-key.mjs <tool>`. OK means the key is fine; check the kit folder was not moved or renamed (the path is fixed when the tool is added; if it was moved, `register.mjs <tool> --remove`, add it again, restart).
- Sign-in page errors about "redirect" or "client": remove it and add it through the other path (app Connectors screen vs `register.mjs`).
- Auto mode blocks a kit command with "cannot determine the safety": switch the session to Manual (`set_session_permission_mode`, mode `default`) if you have that tool, tell them they will click Allow from now on, and re-run. Do not retry blindly.
