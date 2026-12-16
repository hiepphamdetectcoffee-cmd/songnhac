const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const renderer = read('i18n.js');
const vi = JSON.parse(read('locales/vi.json'));

async function loadRenderer(saved, withVietnamese = true) {
  const window = { desktop: { setLanguage: value => { window.nativeLanguage = value; } } };
  const document = { documentElement: {}, querySelectorAll: () => [], addEventListener() {}, dispatchEvent() {} };
  vm.runInNewContext(renderer, {
    document,
    window,
    navigator: { language: 'sv-SE' },
    localStorage: { getItem: () => saved, setItem: (_key, value) => { saved = value; } },
    MutationObserver: class { observe() {} },
    CustomEvent: class {},
    fetch: async file => !withVietnamese && file === 'locales/vi.json'
      ? { ok: false }
      : { ok: true, json: async () => JSON.parse(read(file)) },
  });
  await window.I18n.ready;
  return { window, document };
}

test('the renderer starts in Vietnamese, translates, and keeps English for missing strings', async () => {
  const { window, document } = await loadRenderer();
  assert.equal(window.I18n.language, 'vi');
  assert.equal(window.nativeLanguage, 'vi');
  assert.equal(document.documentElement.lang, 'vi');
  assert.equal(window.I18n.t('Settings'), 'Cài đặt');
  assert.equal(window.I18n.t('An untranslated string'), 'An untranslated string');
  assert.equal(await window.I18n.setLanguage('en'), true);
  assert.equal(window.I18n.t('Settings'), 'Settings');
});

test('the renderer honors a saved language and falls back if the Vietnamese catalog cannot load', async () => {
  assert.equal((await loadRenderer('en')).window.I18n.language, 'en');
  assert.equal((await loadRenderer('sv-SE')).window.I18n.language, 'sv');
  assert.equal((await loadRenderer('not-supported')).window.I18n.language, 'vi');
  assert.equal((await loadRenderer(undefined, false)).window.I18n.language, 'en');
});

test('Vietnamese Settings labels translate the selected player and a pending hardware change', async () => {
  const { window } = await loadRenderer();
  assert.equal(window.I18n.t('Music service: Local player'), 'Dịch vụ âm nhạc: Nhạc trên máy');
  assert.equal(window.I18n.t('Hardware acceleration: off (changes at restart)'), 'Tăng tốc phần cứng: tắt (thay đổi sau khi khởi động lại)');
  assert.equal(window.I18n.t('Hardware acceleration: on (changes at restart)'), 'Tăng tốc phần cứng: bật (thay đổi sau khi khởi động lại)');
});

test('About distinguishes Vietnamese fork notes from Soranix upstream history', async () => {
  const { window } = await loadRenderer();
  const releases = vm.runInNewContext(read('versions.js') + '\nVERSIONS');
  const label = vm.runInNewContext(read('app.js').match(/^function aboutVersionLabel[\s\S]+?^}/m)[0] + '\naboutVersionLabel');
  const current = '1.0.349';
  const fork = releases.find(release => release.v === current);
  const older = releases.find(release => release.upstream);
  assert.match(fork.notes, /Soranix của mixooo.*Việt hóa/);
  assert.equal(fork.upstream, undefined);
  assert.ok(releases.every(release => !/Join the Soranix Discord|discord\.gg\/NGJ5wzVEd5/i.test(release.notes)));
  assert.match(label(fork, current), /^Sóng Nhạc /);
  assert.equal(window.I18n.t(label(older, current)), `Soranix ${older.v} (lịch sử dự án gốc)`);
});

test('native labels default to Vietnamese but honor a saved locale and fall back to English', () => {
  const block = read('main.js').match(/^const LANGUAGE_FILE = [\s\S]+?(?=^let refreshNativeMenus)/m)[0];
  const load = (saved, withVietnamese = true) => vm.runInNewContext(
    block + '({ language: APP_LANGUAGE, settings: nativeText("Show Sóng Nhạc"), missing: nativeText("No translation") })',
    { ROOT: root, path, app: { getPath: () => root }, fs: { readFileSync(file) {
      if (file === path.join(root, 'language.json') && saved !== undefined) return JSON.stringify({ language: saved });
      if (!withVietnamese && file === path.join(root, 'locales/vi.json')) throw new Error('missing catalog');
      return fs.readFileSync(file, 'utf8');
    } } },
  );
  const native = load();
  assert.equal(native.language, 'vi');
  assert.equal(native.settings, vi['Show Sóng Nhạc']);
  assert.equal(native.missing, 'No translation');
  assert.equal(load('en').settings, 'Show Sóng Nhạc');
  assert.equal(load('sv-SE').language, 'sv');
  assert.equal(load(undefined, false).language, 'en');
});
