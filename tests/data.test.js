import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { socialLinks, gamingIdentifiers, footerSocials } from '../src/data/social.js';
import { projects } from '../src/data/projects.js';
import { translations } from '../src/data/translations.js';

const localAssetExists = (assetPath) => existsSync(resolve(process.cwd(), assetPath.replace(/^\.\//, '')));

test('all social destinations retain their IDs and use local SVG assets', () => {
  assert.deepEqual(socialLinks.map((item) => item.id), [
    'instagram', 'snapchat', 'github', 'tiktok', 'discord', 'facebook', 'chess', 'steam',
    'spotify', 'rockstar', 'itch', 'linkedin', 'nexusmods', 'pinterest', 'twitch'
  ]);

  for (const item of socialLinks) {
    assert.ok(item.name && item.handle && item.icon);
    assert.match(item.icon, /^\.\/public\/assets\/icons\/social\/.+\.svg$/);
    assert.ok(localAssetExists(item.icon), `Missing icon for ${item.id}`);
    if (item.id === 'discord') {
      assert.equal(item.copy, 'gdmi_3');
      assert.equal(item.url, undefined);
    } else {
      assert.match(item.url, /^https:\/\//);
    }
  }
});

test('footer keeps only the intended three social shortcuts', () => {
  assert.deepEqual(footerSocials.map((item) => item.id), ['instagram', 'snapchat', 'github']);
});

test('all six gaming identifiers retain copy values and local SVG assets', () => {
  assert.deepEqual(gamingIdentifiers.map((item) => item.id), [
    'steam-friend', 'epic', 'ubisoft', 'ea', 'playstation', 'tlauncher'
  ]);

  for (const item of gamingIdentifiers) {
    assert.ok(item.name && item.value);
    assert.match(item.icon, /^\.\/public\/assets\/icons\/gaming\/.+\.svg$/);
    assert.ok(localAssetExists(item.icon), `Missing icon for ${item.id}`);
  }
});

test('TAAMEN project card is product-focused and keeps both visitor actions', () => {
  assert.equal(projects.length, 1);
  assert.equal(projects[0].id, 'taamen');
  assert.equal(projects[0].version, '2.1');
  assert.equal(projects[0].status.ar, 'مساحة عمل كروية');
  assert.equal(projects[0].features.length, 4);
  assert.equal(projects[0].highlights.length, 4);
  assert.equal(projects[0].liveUrl, 'https://taamenn.com/');
  assert.equal(projects[0].detailsUrl, './projects/taamen.html');

  const publicCopy = [
    projects[0].summary.ar,
    projects[0].summary.en,
    ...projects[0].features.flatMap((feature) => [feature.ar, feature.en]),
    ...projects[0].highlights.flatMap((item) => [item.ar, item.en])
  ].join(' ').toLowerCase();
  assert.doesNotMatch(publicCopy, /workers\.dev|github\.com\/taamenn|wrangler|auth_pepper|resend_api_key/);
});

test('Arabic and English project labels stay aligned with the public product description', () => {
  for (const lang of ['ar', 'en']) {
    assert.ok(translations[lang].socialHeading);
    assert.ok(translations[lang].gamingHeading);
    assert.ok(translations[lang].projectVisit);
    assert.ok(translations[lang].projectDetails);
    assert.match(translations[lang].projectSummary, /TAAMEN|مباريات|football|المباريات/i);
  }

  assert.equal(translations.ar.contactHeading, 'كل الطرق تؤدي إلى روما');
  assert.equal(translations.en.contactHeading, 'All roads lead to Rome');
});
