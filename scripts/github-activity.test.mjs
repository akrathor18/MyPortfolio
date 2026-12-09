import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFile, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { validateSnapshot, summarizeContributions, isSnapshotStale, readActivitySnapshot } from '../src/lib/github-activity.js';

function fixture() {
  const days = [];
  const start = new Date('2024-02-25T00:00:00Z');
  for (let i=0;i<22;i++){const d=new Date(start);d.setUTCDate(d.getUTCDate()+i);days.push({date:d.toISOString().slice(0,10),count:i>=3&&i<=5||i===8?1:0,level:i>=3&&i<=5||i===8?'FIRST_QUARTILE':'NONE'});}
  const weeks=[];for(let i=0;i<days.length;i+=7)weeks.push(days.slice(i,i+7));
  return {schemaVersion:1,username:'akrathor18',profileUrl:'https://github.com/akrathor18',range:{start:days[0].date,end:days.at(-1).date},fetchedAt:'2026-12-01T00:00:00Z',totalContributions:4,weeks};
}
assert.equal(validateSnapshot(fixture(),Date.parse('2026-12-03T00:00:00Z')).totalContributions,4);
{
 const base=fixture();for(const mutate of [x=>x.weeks[0][1].date=x.weeks[0][0].date,x=>x.weeks[1][0].date='2024-03-04',x=>x.weeks[0][0].count=-1,x=>x.fetchedAt='nope',x=>x.totalContributions=0]){const x=structuredClone(base);mutate(x);assert.throws(()=>validateSnapshot(x,Date.parse('2026-12-03T00:00:00Z')));}
}
// A partial calendar can still have the right total when a missing day had zero activity.
for (const removeDay of [
  weeks => weeks[0].shift(),
  weeks => weeks[0].splice(1, 1),
  weeks => weeks.pop(),
]) {
  const partial = fixture();
  removeDay(partial.weeks);
  assert.throws(() => validateSnapshot(partial, Date.parse('2026-12-03T00:00:00Z')));
}
assert.deepEqual(summarizeContributions(fixture().weeks.flat()),{totalContributions:4,activeDays:4,longestStreak:3});
{
 const x=fixture();assert.equal(isSnapshotStale(x,Date.parse('2026-12-20T00:00:00Z')),true);
 assert.equal(await readActivitySnapshot(join(tmpdir(),'missing-github-data.json')),null);
 const dir=await mkdtemp(join(tmpdir(),'activity-test-'));try{const file=join(dir,'snapshot.json');await writeFile(file,'{');assert.equal(await readActivitySnapshot(file),null);await writeFile(file,JSON.stringify(x));assert.ok((await readActivitySnapshot(file, Date.parse('2026-12-03T00:00:00Z'))).snapshot);}finally{await rm(dir,{recursive:true,force:true});}
}
console.log('GitHub activity validation, date boundaries, statistics and fallback checks passed.');

// Exercise the actual CLI against a temporary portfolio tree. The preload exists
// only in the child process and never touches the production refresh entry point.
function installMock() {
  globalThis.fetch = async (url, options) => {
    const mode = process.env.TEST_MODE;
    const marker = process.env.ACTIVITY_TOKEN;
    if (mode === 'network') throw new Error(marker);
    const scopesByMode = {
      scope: '', excessive: ' repo , read:user ', broader: 'user', unknown: marker,
      normalized: ' read:user , read:user ', missingScopes: null, restVerified: null,
      restExcess: null, restDenied: null, restEmpty: null,
    };
    let scopes = Object.hasOwn(scopesByMode, mode) ? scopesByMode[mode] : 'read:user';
    if (url === 'https://api.github.com/user') {
      if (options.method !== 'HEAD' || options.headers.Authorization !== 'Bearer ' + marker) throw new Error(marker);
      if (mode === 'restDenied') return new Response(null, { status: 401 });
      const restScopes = { missingScopes: null, restVerified: 'read:user', restExcess: 'repo, read:user', restEmpty: '' };
      if (!Object.hasOwn(restScopes, mode)) throw new Error(marker);
      scopes = restScopes[mode];
      return new Response(null, { headers: scopes === null ? {} : { 'x-oauth-scopes': scopes } });
    }
    const headers = scopes === null ? {} : { 'x-oauth-scopes': scopes };
    if (mode === 'expired') return new Response(marker, { status: 401 });
    if (mode === 'limit') return new Response(marker, { status: 429 });
    if (mode === 'malformed') return new Response(marker, { headers });
    const { variables } = JSON.parse(options.body);
    const from = new Date(variables.from);
    const weeks = [];
    for (const d = new Date(from); d <= new Date(variables.to); d.setUTCDate(d.getUTCDate() + 1)) {
      if (!weeks.length || !d.getUTCDay()) weeks.push({ contributionDays: [] });
      weeks.at(-1).contributionDays.push({
        date: d.toISOString().slice(0, 10), contributionCount: 1, contributionLevel: 'FIRST_QUARTILE',
        privateMetadata: marker,
      });
    }
    const totalContributions = weeks.reduce((sum, w) => sum + w.contributionDays.length, 0);
    if (mode === 'incomplete') weeks.at(-1).contributionDays.pop();
    const data = {
      viewer: { login: mode === 'viewer' ? 'other' : 'akrathor18' },
      user: {
        login: mode === 'identity' ? 'other' : 'akrathor18',
        contributionsCollection: { contributionCalendar: { totalContributions, weeks } },
      },
    };
    return Response.json({ data, errors: mode === 'graphql' ? [{ message: marker }] : [] }, { headers });
  };
}

const workspace = await mkdtemp(join(tmpdir(), 'activity-cli-'));
try {
  for (const dir of ['scripts', 'src/lib', 'public/data']) {
    await mkdir(join(workspace, dir), { recursive: true });
  }
  for (const path of ['scripts/update-github-activity.mjs', 'src/lib/github-activity.js']) {
    await copyFile(new URL('../' + path, import.meta.url), join(workspace, path));
  }
  const mock = join(workspace, 'mock.mjs');
  await writeFile(mock, '(' + installMock.toString() + ')();');
  const target = join(workspace, 'public/data/github-activity.json');
  const previous = JSON.stringify({ ...fixture(), fetchedAt: '2024-03-18T00:00:00Z' });
  await writeFile(target, previous);
  const marker = 'ghp_test-only-private-marker';
  const cases = {
    missing: /Missing activity credential/, expired: /denied access/, limit: /rate limit/,
    graphql: /GraphQL returned errors/, network: /network request/, malformed: /Invalid API response/,
    missingScopes: /REST X-OAuth-Scopes: missing/, restEmpty: /REST X-OAuth-Scopes: empty/,
    restVerified: /REST X-OAuth-Scopes: read:user/, restDenied: /denied access/,
    restExcess: /REST X-OAuth-Scopes: read:user, repo/, excessive: /GraphQL X-OAuth-Scopes: read:user, repo/,
    normalized: /GraphQL X-OAuth-Scopes: read:user\./, unknown: /unrecognized scope/, broader: /scoped only/,
    wrongType: /classic personal access token/, scope: /GraphQL X-OAuth-Scopes: empty/, identity: /verified contribution calendar/, viewer: /verified contribution calendar/,
    incomplete: /invalid or incomplete snapshot/, success: /Validated and wrote/,
  };
  for (const [mode, message] of Object.entries(cases)) {
    await writeFile(target, previous);
    const success = ['success', 'normalized', 'restVerified'].includes(mode);
    const credential = mode === 'wrongType' ? 'unsupported-marker' : marker;
    const result = spawnSync(process.execPath, ['--import', './mock.mjs', 'scripts/update-github-activity.mjs'], {
      cwd: workspace, encoding: 'utf8',
      env: { TEST_MODE: mode, ACTIVITY_TOKEN: mode === 'missing' ? '' : credential },
    });
    if (result.error) throw result.error;
    const log = result.stdout + result.stderr;
    assert.equal(result.status, success ? 0 : 1, mode);
    assert.match(log, message);
    assert.ok(!log.includes(credential), mode + ' leaked mock metadata');
    const saved = await readFile(target, 'utf8');
    if (success) {
      const snapshot = validateSnapshot(JSON.parse(saved));
      assert.ok(snapshot.fetchedAt > JSON.parse(previous).fetchedAt);
      assert.ok(snapshot.totalContributions >= 365);
      assert.ok(!saved.includes(marker) && !saved.includes('privateMetadata'));
    } else {
      assert.equal(saved, previous, mode + ' modified the prior snapshot');
    }
  }
} finally {
  await rm(workspace, { recursive: true, force: true });
}
console.log('Isolated CLI checks passed for missing credentials, API failures, preservation and a successful refresh.');

// Exercise the release step with real files and a simulated public Hosting endpoint.
const release = await mkdtemp(join(tmpdir(), 'activity-release-'));
try {
  const preload = join(release, 'hosting.mjs');
  await writeFile(preload, `globalThis.fetch = async (url, options) => {
    if (url.origin !== 'https://ashish-codes.web.app' || url.pathname !== '/data/github-activity.json'
        || !url.searchParams.has('release_check') || options.cache !== 'no-store'
        || options.headers) throw new Error('Unexpected Hosting request');
    return new Response(process.env.LIVE_BODY, {status: Number(process.env.LIVE_STATUS)});
  };`);
  const old = JSON.stringify({ ...fixture(), fetchedAt: '2024-04-01T00:00:00Z' });
  const newer = JSON.stringify({ ...fixture(), fetchedAt: '2024-05-01T00:00:00Z' }, null, 2) + '\n';
  const invalid = JSON.stringify({ ...JSON.parse(newer), totalContributions: 999 });
  const cases = [
    // outcome, event, workspace bytes, Hosting bytes/status, selected source, deploy
    ['success', 'push', newer, old, 'refreshed', true],
    ['success', 'push', old, newer, 'deployed', true],
    ['failure', 'push', old, newer, 'deployed', true],
    ['failure', 'workflow_dispatch', newer, old, 'repository', true],
    ['failure', 'push', null, newer, 'deployed', true],
    ['failure', 'push', invalid, newer, 'deployed', true],
    ['failure', 'push', newer, 404, 'repository', true],
    ['failure', 'schedule', old, newer, 'deployed', false],
    ['failure', 'schedule', newer, newer, 'deployed', false],
    ['failure', 'schedule', newer, old, 'repository', true],
    ['failure', 'push', null, 404, null],
    ['failure', 'push', invalid, 404, null],
    ['failure', 'push', newer, 503, null],
    ['failure', 'push', newer, invalid, null],
  ];
  const step = new URL('./select-release-calendar.mjs', import.meta.url);
  const { fileURLToPath } = await import('node:url');
  for (const [outcome, event, input, live, source, deploy] of cases) {
    const path = join(release, 'public/data/github-activity.json');
    const output = join(release, 'output');
    await mkdir(join(release, 'public/data'), { recursive: true });
    await rm(path, { force: true });
    if (input !== null) await writeFile(path, input);
    await writeFile(output, '');
    const result = spawnSync(process.execPath, ['--import', './hosting.mjs', fileURLToPath(step)], {
      cwd: release, encoding: 'utf8',
      env: { REFRESH_OUTCOME: outcome, GITHUB_EVENT_NAME: event, GITHUB_OUTPUT: output,
        LIVE_STATUS: typeof live === 'number' ? String(live) : '200', LIVE_BODY: typeof live === 'string' ? live : '' },
    });
    if (result.error) throw result.error;
    assert.equal(result.status, source ? 0 : 1, result.stderr);
    assert.equal(await readFile(output, 'utf8'), source ? `deploy=${deploy}\nsource=${source}\n` : '');
    if (source) {
      assert.equal(await readFile(path, 'utf8'), source === 'deployed' ? live : input);
      assert.equal(result.stderr.includes('::warning::'), outcome === 'failure');
    }
  }
} finally {
  await rm(release, { recursive: true, force: true });
}
console.log('Release checks passed for refresh, fallback, rollback protection, scheduled skips and blocked deployments.');
