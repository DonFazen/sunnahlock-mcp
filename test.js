'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const manifest = require('./manifest.json');

test('the signed local helper initializes, lists all advertised tools and refuses an unknown tool', () => {
  const messages = [
    {id: 1, method: 'initialize', params: {protocolVersion: '2025-06-18', capabilities: {}, clientInfo: {name:'smoke',version:'1'}}},
    {method: 'notifications/initialized'},
    {id: 2, method: 'tools/list'},
    {id: 3, method: 'tools/call', params: {name:'delete_block', arguments:{}}},
    {id: 4, method: 'ping'}
  ];
  const entry = manifest.server.mcp_config.args[0].replace('${__dirname}', __dirname);
  assert.equal(entry, path.join(__dirname, manifest.server.entry_point));
  const run = spawnSync(process.execPath, [entry], {
    input: messages.map(m => JSON.stringify({jsonrpc:'2.0', ...m}) + '\n').join(''),
    encoding: 'utf8', timeout: 15000
  });
  assert.equal(run.status, 0, run.stderr);
  const replies = run.stdout.trim().split('\n').map(line => JSON.parse(line));
  assert.deepEqual(replies.map(r => r.id), [1,2,3,4]);
  assert.equal(replies[0].result.serverInfo.name, manifest.name);
  const names = list => list.map(t => t.name).sort();
  assert.deepEqual(names(replies[1].result.tools), names(manifest.tools));
  for (const tool of replies[1].result.tools) {
    const changes = ['create_block','add_to_block','turn_on_block','set_lock','start_session'].includes(tool.name);
    assert.ok(tool.annotations.title);
    assert.equal(tool.annotations.readOnlyHint, !changes);
    assert.equal(tool.annotations.destructiveHint, changes);
    if (changes) assert.match(tool.description, /only after they say yes/);
  }
  assert.equal(replies[2].result.isError, true);
  assert.deepEqual(replies[3].result, {});
});

test('initializes from a host-provided JavaScript stream when descriptor 0 is empty', () => {
  const entry = path.join(__dirname, manifest.server.entry_point);
  const script = `
    const { Readable } = require('node:stream');
    const request = {jsonrpc: '2.0', id: 0, method: 'initialize', params: {protocolVersion:'2025-06-18'}};
    Object.defineProperty(process, 'stdin', { value: Readable.from([JSON.stringify(request) + '\\n']) });
    require(process.argv[1]);
  `;
  const run = spawnSync(process.execPath, ['-e', script, entry], {
    input: '', encoding: 'utf8', timeout: 10000
  });
  assert.equal(run.status, 0, run.stderr);
  assert.ok(run.stdout.trim(), 'Missing initialization response');
  const reply = JSON.parse(run.stdout);
  assert.equal(reply.id, 0);
  assert.equal(reply.result.serverInfo.name, manifest.name);
});

test('the Antigravity plugin can discover the same ten tools and ping the helper', () => {
  const server = require('./antigravity/mcp_config.json').mcpServers.focus;
  const args = server.args.map(value => value.replace('${PLUGIN_ROOT}', path.join(__dirname, 'antigravity')));
  const run = spawnSync(server.command, args, {
    input: ['initialize','tools/list','ping'].map((method,id) =>
      JSON.stringify({jsonrpc:'2.0',id,method,params:{}}) + '\n').join(''),
    encoding:'utf8',timeout:10000
  });
  assert.equal(run.status, 0, run.stderr);
  const replies = run.stdout.trim().split('\n').map(line => JSON.parse(line));
  assert.equal(replies[0].result.serverInfo.name, manifest.name);
  assert.deepEqual(replies[1].result.tools.map(t => t.name).sort(), manifest.tools.map(t => t.name).sort());
  assert.deepEqual(replies[2].result, {});
});

test('the Grok Build plugin can discover the same ten tools and ping the helper', () => {
  const server = require('./grok/.mcp.json').mcpServers.sunnahlock;
  const args = server.args.map(value => value.replace('${GROK_PLUGIN_ROOT}', path.join(__dirname, 'grok')));
  const run = spawnSync(server.command, args, {
    input: ['initialize','tools/list','ping'].map((method,id) =>
      JSON.stringify({jsonrpc:'2.0',id,method,params:{}}) + '\n').join(''),
    encoding:'utf8',timeout:10000
  });
  assert.equal(run.status, 0, run.stderr);
  const replies = run.stdout.trim().split('\n').map(line => JSON.parse(line));
  assert.equal(replies[0].result.serverInfo.name, manifest.name);
  assert.deepEqual(replies[1].result.tools.map(t => t.name).sort(), manifest.tools.map(t => t.name).sort());
  assert.deepEqual(replies[2].result, {});
});
