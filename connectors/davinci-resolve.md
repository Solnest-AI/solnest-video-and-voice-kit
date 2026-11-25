# DaVinci Resolve

**Status:** official (Blackmagic Design ships an MCP server inside DaVinci Resolve 21.1). Local program, no key, no account.
**Server name:** `davinci-resolve`, which runs Resolve's own `ResolveMCP` program.
**Verified (Mac):** on a Mac with DaVinci Resolve Studio 21.1.1, `ResolveMCP` sits at `/Applications/DaVinci Resolve/DaVinci Resolve.app/Contents/Applications/ResolveMCP` and its `--help` says "MCP server for DaVinci Resolve" (checked 2026-11-04).
**NOT verified:** the Windows location (the kit guesses `C:\Program Files\Blackmagic Design\DaVinci Resolve\ResolveMCP.exe`), whether the free version of Resolve includes it, and the exact menu name. A third-party guide (Simbastack-hq/resolve-edit-kit, MIT) says Resolve 21.1 added **File > Setup AI Assistants**; that menu has not been checked by us.

## What it lets Claude do
Drive Resolve through its scripting API: build timelines, place clips, add markers, set up renders, and look things up in the scripting docs. Claude runs scripts inside your open Resolve.

## What you need
- DaVinci Resolve 21.1 or newer installed (Studio is what we tested). Resolve must be open for most actions.
- If Claude cannot reach Resolve: in Resolve, Preferences > System > General > External scripting using = **Local**.

## Connect
Already connected? The scoreboard shows anything with "Resolve" or "DaVinci" in the name (Resolve's own setup names it `DaVinci Resolve`). Skip it.

1. Check the version: Mac, run `defaults read "/Applications/DaVinci Resolve/DaVinci Resolve.app/Contents/Info" CFBundleShortVersionString`. It must be 21.1 or higher. Older: tell them to update Resolve first.
2. Option 1 (Resolve's own way): in Resolve, look for **File > Setup AI Assistants** and pick Claude Code. If that menu is not there, do not insist: use option 2.
3. Option 2 (this kit): `node scripts/register.mjs davinci-resolve`. On Windows, if it says `NOT_FOUND`, search for the file: `find "/c/Program Files" -iname "ResolveMCP*" 2>/dev/null | head`. If found, tell the user the path and register it by hand with `claude mcp add-json davinci-resolve '{"type":"stdio","command":"<that path>","args":[]}' --scope user`. If not found, their Resolve version does not ship it: stop and say so.
4. Fully quit and reopen Claude Code, then "verify my connections".

## Verify (read-only)
Ask: "Is DaVinci Resolve running, and what version?" (the server has a status tool). A version back means it works. Do not run scripts that change a project to test it.

## Try these
- "What's new in this version of Resolve's scripting API?"
- "List the timelines in my open project and how long each one is."
- "Build a rough cut timeline from the clips in my Media Pool, in filename order." (Claude shows the plan and waits for your yes.)

## Good to know
- For a full AI editing workflow on top of this (paper edits, Whisper word timings, motion graphics), the free third-party `resolve-edit-kit` by Simbastack is worth a look: github.com/Simbastack-hq/resolve-edit-kit. It is not part of this kit and not made by Solnest AI.
- Scripts can change your project. Claude asks before running anything that edits.

## Remove
`node scripts/register.mjs davinci-resolve --remove`. If Resolve's own setup added it under another name, `claude mcp remove "DaVinci Resolve" --scope user`.
