// Every tool this kit knows about. Read by lib.mjs, scoreboard.mjs, register.mjs.
// kind: 'oauth'  = vendor's official remote server, browser sign-in, no key.
//       'stdio'  = a local program Claude Code starts (no key).
//       'plugin' = a Claude Code plugin (marketplace + install).
//       'stdio-key' = a local program that needs a key. Claude Code starts
//                 scripts/run-mcp.mjs, which reads .env and starts the real server
//                 (`run`) with the key in that server's environment only.
// match: how the scoreboard recognises the tool in `claude mcp list`, including
// claude.ai connectors ("claude.ai Higgsfield") and servers added by other kits.
import fs from 'node:fs';

export const KIT_NAME = 'video-and-voice-kit';

const RESOLVE_MAC = '/Applications/DaVinci Resolve/DaVinci Resolve.app/Contents/Applications/ResolveMCP';
// UNVERIFIED: the Windows location has not been checked on a real Windows install.
const RESOLVE_WIN = [
  'C:\\Program Files\\Blackmagic Design\\DaVinci Resolve\\ResolveMCP.exe',
];

export const TOOLS = {
  higgsfield: {
    label: 'Higgsfield', kind: 'oauth', url: 'https://mcp.higgsfield.ai/mcp',
    match: [/higgsfield/i], file: 'higgsfield.md',
  },
  heygen: {
    label: 'HeyGen', kind: 'oauth', url: 'https://mcp.heygen.com/mcp/v1/',
    match: [/heygen/i], file: 'heygen.md',
  },
  elevenlabs: {
    label: 'ElevenLabs', kind: 'oauth', url: 'https://api.elevenlabs.io/v1/mcp',
    match: [/eleven\s*labs/i], file: 'elevenlabs.md',
  },
  descript: {
    label: 'Descript', kind: 'oauth', url: 'https://api.descript.com/v2/mcp',
    match: [/descript/i], file: 'descript.md',
  },
  'davinci-resolve': {
    label: 'DaVinci Resolve', kind: 'stdio', server: 'davinci-resolve',
    match: [/resolve/i, /davinci/i], file: 'davinci-resolve.md',
    command: () => {
      if (process.platform === 'darwin') return fs.existsSync(RESOLVE_MAC) ? RESOLVE_MAC : null;
      if (process.platform === 'win32') return RESOLVE_WIN.find((p) => fs.existsSync(p)) || null;
      return null;
    },
    args: [],
  },
  kie: {
    label: 'Kie.ai', kind: 'stdio-key', file: 'kie.md',
    match: [/(^|[:\s])kie([-_. ]?ai)?$/i],
    keys: [{ name: 'KIE_API_KEY' }],
    installer: 'install-kie.mjs', test: 'kie',
    // venv: folder whose .venv holds the Python that runs args[0].
    run: { venv: 'servers/kie', args: ['servers/kie/server.py'], env: { KIE_API_KEY: 'KIE_API_KEY' } },
  },
  nanobanana: {
    label: 'Nano Banana (Gemini images)', kind: 'stdio-key', file: 'nanobanana.md',
    match: [/nano[-_ ]?banana/i],
    keys: [{ name: 'GEMINI_API_KEY' }],
    optionalKeys: [{ name: 'NANOBANANA_MODEL', optional: true }],
    installer: 'install-nanobanana.mjs', test: 'gemini',
    // entry: a Node script (built by the installer) that this kit's Node runs.
    run: {
      entry: 'vendor/nanobanana/mcp-server/dist/index.js',
      env: { NANOBANANA_API_KEY: 'GEMINI_API_KEY', NANOBANANA_MODEL: 'NANOBANANA_MODEL' },
    },
  },
  remotion: {
    label: 'Remotion Superpowers', kind: 'plugin', file: 'remotion.md',
    plugin: { marketplace: 'DojoCodingLabs/remotion-superpowers', id: 'remotion-superpowers@remotion-superpowers' },
  },
  hyperframes: {
    label: 'HyperFrames', kind: 'plugin', file: 'hyperframes.md',
    plugin: { marketplace: 'heygen-com/hyperframes', id: 'hyperframes@hyperframes' },
  },
};
