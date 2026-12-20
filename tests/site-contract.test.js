import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const read = (path) => readFileSync(resolve(root, path), 'utf8');

test('personal site keeps its five scenes, language switch, and share dialog', () => {
  const html = read('index.html');
  for (const scene of ['identity', 'social', 'gaming', 'projects', 'contact']) {
    assert.match(html, new RegExp(`data-scene="${scene}"`));
  }

  for (const id of ['shareButton', 'shareDialog', 'shareClose', 'nativeShareButton', 'copyShareButton', 'languageToggle']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }

  assert.match(html, /<a class="skip-link" href="#main">/);
  assert.doesNotMatch(html, /EV TELEMETRY|<nav\b/i);
  assert.match(html, /<title>Omarr<\/title>/);
});

test('profile and ambient design assets remain present', () => {
  const html = read('index.html');
  const ambient = read('src/styles/ambient.css');
  const scenes = read('src/features/scene-engine.js');

  assert.match(html, /avatars\.githubusercontent\.com\/u\/152491762/);
  assert.match(html, /aurora-background\.webp/);
  assert.match(html, /aurora-ribbons/);
  assert.match(ambient, /aurora-current-a/);
  assert.match(ambient, /aurora-current-b/);
  assert.match(scenes, /getBoundingClientRect/);
  assert.match(scenes, /--scene-focus/);
  assert.ok(existsSync(resolve(root, 'public/visuals/aurora-background.webp')));
});

test('TAAMEN card and details page have separate live and information actions', () => {
  const component = read('src/components/project-grid.js');
  const page = read('projects/taamen.html');

  assert.match(component, /project\.liveUrl/);
  assert.match(component, /project\.detailsUrl/);
  assert.match(component, /project\.highlights/);
  assert.match(page, /https:\/\/taamenn\.com\//);
  assert.match(page, /id="experience"/);
  assert.match(page, /id="workflow"/);
  assert.match(page, /Tactical Playground|مساحة التخطيط التكتيكي/);
  assert.ok(existsSync(resolve(root, 'public/visuals/taamen-brand-opaque.webp')));
});

test('TAAMEN presentation is visitor-focused and excludes internal infrastructure details', () => {
  const page = read('projects/taamen.html');
  const component = read('src/components/project-grid.js');
  const publicData = read('src/data/projects.js');
  const combined = `${page}\n${component}\n${publicData}`.toLowerCase();

  assert.match(page, /مركز المباريات/);
  assert.match(page, /الأرشيف الكروي/);
  assert.match(page, /اكتشاف الملاعب/);
  assert.match(page, /الأدوات الذكية/);
  assert.doesNotMatch(combined, /workers\.dev|github\.com\/taamenn|wrangler|auth_pepper|resend_api_key|durable objects|cloudflare workers|google oauth/);
  assert.doesNotMatch(combined, /قادمة قريباً|coming soon/);
});

test('TAAMEN details page has Arabic/English metadata and structured product information', () => {
  const page = read('projects/taamen.html');
  const script = read('src/taamen-page.js');
  const styles = read('src/styles/details.css');

  assert.match(page, /name="description"/);
  assert.match(page, /property="og:title"/);
  assert.match(page, /rel="canonical"/);
  assert.match(page, /application\/ld\+json/);
  assert.match(page, /data-ar=/);
  assert.match(page, /data-en=/);
  assert.match(script, /document\.documentElement\.dir/);
  assert.match(script, /socialDescription\.content/);
  assert.match(styles, /details-steps-grid/);

  const schemaMatch = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(schemaMatch, 'Structured data script should exist');
  const schema = JSON.parse(schemaMatch[1]);
  assert.equal(schema['@type'], 'SoftwareApplication');
  assert.equal(schema.name, 'TAAMEN');
});

test('public sitemap contains only the portfolio and TAAMEN information page', () => {
  const sitemap = read('sitemap.xml');
  assert.match(sitemap, /https:\/\/omar-i9\.github\.io\/omar-i9\//);
  assert.match(sitemap, /https:\/\/omar-i9\.github\.io\/omar-i9\/projects\/taamen\.html/);
  assert.doesNotMatch(sitemap, /workers\.dev|github\.com\/taamenn/);
});
