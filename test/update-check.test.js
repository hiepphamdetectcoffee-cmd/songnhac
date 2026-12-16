const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const main = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
const helpers = main.match(/^const configuredRepo = [\s\S]+?(?=^\/\/ where the MSI installs)/m)[0];
const check = main.match(/^  async function checkForUpdate\([\s\S]+?(?=^  async function installUpdate)/m)[0];
const repo = 'example/songnhac';

async function runCheck(status, manual = true, release) {
  const events = [];
  const logs = [];
  const checkForUpdate = vm.runInNewContext(helpers + check + 'checkForUpdate', {
    process: { env: { SONGNHAC_UPDATE_REPO: repo } },
    fetch: async url => {
      assert.equal(url, `https://api.github.com/repos/${repo}/releases/latest`);
      return new Response(JSON.stringify(release ?? { message: 'Not Found' }), { status });
    },
    UPD: {},
    MANAGED: false,
    PORTED: null,
    app: { getVersion: () => '1.0.0' },
    say: event => events.push({ ...event }),
    console: { log: (...args) => logs.push(args) },
  });
  await checkForUpdate(manual);
  return { events, logs };
}

test('a repository with no published releases reports no update on request and is quiet in the background', async () => {
  assert.deepEqual(await runCheck(404), {
    events: [{ state: 'none', version: '1.0.0' }],
    logs: [],
  });
  assert.deepEqual(await runCheck(404, false), { events: [], logs: [] });
});

test('other GitHub failures still report an update check error', async () => {
  assert.deepEqual(await runCheck(403), {
    events: [{ state: 'error', message: 'GitHub answered 403' }],
    logs: [['[update] check failed:', 'GitHub answered 403']],
  });
});

test('a newer release with valid assets still reports an available update', async () => {
  const base = `https://github.com/${repo}/releases/download/v1.1.0/`;
  const assets = ['songnhac.msi', 'songnhac.msi.sha256']
    .map(name => ({ name, size: 1048576, browser_download_url: base + name }));
  assert.deepEqual(await runCheck(200, true, { tag_name: 'v1.1.0', assets, body: 'Release notes' }), {
    events: [{ state: 'available', manual: true, launch: false, version: '1.1.0', current: '1.0.0', sizeMB: 1, notes: 'Release notes' }],
    logs: [],
  });
});
