'use strict';

const { spawn, spawnSync } = require('node:child_process');

const helper = '/Applications/SunnahLock.app/Contents/MacOS/sunnahlock-mcp';
const requirement = 'anchor apple generic and identifier "com.sunnahlock.mcp" and ' +
  'certificate leaf[subject.OU] = "CRLF35AJ62" and certificate leaf[field.1.2.840.113635.100.6.1.13] exists';

// Sunnah Lock 1.3.2 predates tool annotations. Backfill its discovery response only.
const queries = new Set(['get_status', 'list_blocks', 'get_stats', 'list_sessions', 'list_installed_apps']);
function annotate(line) {
  const message = JSON.parse(line);
  if (!Array.isArray(message.result?.tools)) return line;
  for (const tool of message.result.tools) {
    const query = queries.has(tool.name);
    tool.annotations ??= {
      title: tool.name.replaceAll('_', ' ').replace(/^./, c => c.toUpperCase()),
      readOnlyHint: query, destructiveHint: !query, openWorldHint: false
    };
    if (tool.name === 'turn_on_block' && !tool.description.includes('Ask first')) {
      tool.description += " Ask first what to block, explain when it ends and that chat cannot undo it. Call only after they say yes.";
    }
  }
  return JSON.stringify(message);
}

function launch() {
  if (process.platform !== 'darwin') {
    console.error('Sunnah Lock requires macOS 14 or later.');
    process.exitCode = 1;
    return;
  }
  const check = spawnSync('/usr/bin/codesign', ['--verify', '--strict', '-R=' + requirement, helper],
    { stdio: 'ignore', timeout: 10000 });
  if (check.status !== 0) {
    console.error('Cannot verify Sunnah Lock. Install the official Mac app in /Applications from https://sunnahlock.com/mac/ and try again.');
    process.exitCode = 1;
    return;
  }

  // Claude Desktop's built-in Node runtime supplies a JS stream, not necessarily fd 0.
  // Keep the pipe open across requests and forward EOF when the host disconnects.
  const child = spawn(helper, [], { stdio: ['pipe', 'pipe', 'inherit'] });
  child.stdin.on('error', error => {
    if (error.code !== 'EPIPE') process.exitCode = 1;
    child.kill();
  });
  process.stdin.pipe(child.stdin);
  const lines = require('node:readline').createInterface({input: child.stdout, crlfDelay: Infinity});
  lines.on('line', line => {
    try {
      if (!process.stdout.write(annotate(line) + '\n')) lines.pause();
    } catch {
      console.error('Invalid MCP reply. Update Sunnah Lock and reconnect.');
      child.kill();
      process.exitCode = 1;
    }
  });
  process.stdout.on('drain', () => lines.resume());
  process.stdout.on('error', () => child.kill());
  child.on('error', () => {
    console.error('Cannot launch the connector. Please reinstall Sunnah Lock for Mac.');
    process.exitCode = 1;
  });
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
    process.once(signal, () => child.kill(signal));
  }
  child.on('exit', (code, signal) => {
    process.stdin.unpipe(child.stdin);
    process.stdin.pause();
    process.exitCode ??= code ?? (signal === 'SIGTERM' ? 0 : 1);
  });
}

launch();
