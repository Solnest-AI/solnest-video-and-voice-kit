# Changelog

## 1.0.1

- Fixed startup registration on Python 3.9 by writing the updater script with consistent line endings.
- Setup checks that the Python launcher works before replacing a previous copy. It stops if the temporary folder cannot be created.

## 1.0.0

First release as its own GitHub repo.
- Install by pasting the repo link into Claude Code and saying "set this up".
- Connects Higgsfield, HeyGen, ElevenLabs, Descript, DaVinci Resolve, and the Remotion Superpowers and HyperFrames plugins.
- New: Kie.ai (many image and video models on one key) and Nano Banana (Google's Gemini image models).
- The kit lives in `solnest/video-and-voice-kit` in your home folder. Setup puts it there, so Kie and Nano Banana always find their key file.
- Updates install themselves once a day, in the background, from published releases only. If a new release does not load, the old one is put back by itself.
- An update never touches your keys (`.env`), the Kie and Nano Banana servers built on your computer, any file you added, or anything connected in Claude Code. Changes you ask for are kept in `~/.solnest/video-and-voice-kit/my-instructions.md`.
