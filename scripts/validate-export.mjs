import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { validateSnapshot } from '../src/lib/github-activity.js';
import { join } from 'node:path';

const expectedSlugs = ['studyhub', 'chatspark', 'urbanmart', 'inventlab', 'shophub'];
const strictCase = process.platform !== 'win32' || process.argv.includes('--exact-case');
const site = 'https://ashish-codes.web.app';
const source = readFileSync('src/data/projects.js', 'utf8');
const { projects, projectsData } = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
);

function exportedFile(path) {
  let directory = 'out';
  for (const part of path.split('/').filter(Boolean)) {
    const entries = readdirSync(directory);
    // Windows may merge the /projects/ routes and /Projects/ assets at export.
    const match = entries.find(entry => entry === part)
      ?? (!strictCase && directory === 'out' && /^(projects|Projects)$/.test(part)
        ? entries.find(entry => /^(projects|Projects)$/.test(entry))
        : undefined);
    assert.ok(match, `Missing or incorrectly cased export file: ${path} (at ${part})`);
    directory = join(directory, match);
  }
  assert.ok(statSync(directory).isFile(), `Expected a file: ${path}`);
  assert.ok(statSync(directory).size > 0, `Empty export file: ${path}`);
  return directory;
}

const readArtifact = path => readFileSync(exportedFile(path), 'utf8');
assert.deepEqual(projects.map(project => project.id).sort(), [...expectedSlugs].sort());
assert.deepEqual(projectsData.map(project => project.id).sort(), [...expectedSlugs].sort());

const home = readArtifact('/index.html');
const activityPath = '/data/github-activity.json';
if (process.argv.includes('--exact-case') || existsSync('public' + activityPath)) {
  const snapshotText = readFileSync('public' + activityPath, 'utf8');
  const snapshot = validateSnapshot(JSON.parse(snapshotText));
  assert.ok(readArtifact(activityPath) === snapshotText, 'Exported activity differs from build input.');
  const updated = new Date(snapshot.fetchedAt).toLocaleString('en-IN', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata',
  });
  assert.ok(home.includes(updated) && home.includes(snapshot.range.end) && home.includes('gh-desktop-calendar'),
    'Homepage is missing the refreshed calendar or timestamp.');
}
const notFound = readArtifact('/404.html');
assert.match(notFound, /<h1[^>]*>404<\/h1>/);
assert.match(notFound, /Page Not Found/);

const sitemap = readArtifact('/sitemap.xml');
const sitemapLocations = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
const expectedLocations = [`${site}/`, ...expectedSlugs.map(slug => `${site}/projects/${slug}/`)];
assert.deepEqual(sitemapLocations.sort(), expectedLocations.sort());
const robots = readArtifact('/robots.txt');
assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${site}/sitemap.xml`));

const assets = new Set(['/favicon.png', '/og-image.png']);
const pages = [home, notFound];
for (const project of projectsData) {
  const route = `/projects/${project.id}/`;
  const html = readArtifact(`${route}index.html`);
  assert.ok(home.includes(`href="${route}"`), `Homepage link missing: ${route}`);
  assert.ok(html.includes(`<title>${project.title} | Ashish Kumar</title>`), `Wrong page at ${route}`);
  for (const { image } of project.screenshots) {
    assert.ok(html.includes(`src="${image}"`), `Screenshot missing from ${route}: ${image}`);
    assets.add(image);
  }
  pages.push(html);
}

for (const html of pages) {
  for (const [, path] of html.matchAll(/\b(?:src|href)="(\/(?!\/)[^"?#]+)(?:[?#][^"]*)?"/g)) {
    if (/\.[a-z\d]+$/i.test(path)) assets.add(path);
  }
}
for (const asset of assets) exportedFile(asset);

console.log(`Validated homepage, ${expectedSlugs.length} project routes, custom 404, sitemap, robots and ${assets.size} assets.`);
if (!strictCase) console.log('Windows permits merging the top-level /projects and /Projects directories. Linux CI requires exact casing throughout.');
