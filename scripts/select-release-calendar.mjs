import { randomUUID } from 'node:crypto';
import { appendFile, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { validateSnapshot } from '../src/lib/github-activity.js';

const path = 'public/data/github-activity.json';

function candidate(bytes) {
  const snapshot = validateSnapshot(JSON.parse(bytes.toString('utf8')));
  return { bytes, time: Date.parse(snapshot.fetchedAt) };
}

async function deployedCalendar() {
  const url = new URL('https://ashish-codes.web.app/data/github-activity.json');
  url.searchParams.set('release_check', randomUUID());
  const response = await fetch(url, {
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  });
  if (response.status === 404) return null;
  if (response.status !== 200) throw new Error(`Hosting returned HTTP ${response.status}.`);
  return candidate(Buffer.from(await response.arrayBuffer()));
}

const refreshed = process.env.REFRESH_OUTCOME === 'success';
if (!refreshed && process.env.REFRESH_OUTCOME !== 'failure') {
  throw new Error('Unknown contribution refresh outcome.');
}

let local;
try {
  local = candidate(await readFile(path));
} catch {
  if (refreshed) throw new Error('Refresh reported success but its output failed validation.');
  console.warn('Repository snapshot missing or invalid.');
}

// The production job holds its shared release lock through this read, build and deploy.
const live = await deployedCalendar();
if (!local && !live) throw new Error('No valid activity snapshot is available for deployment.');
const useLive = live && (!local || live.time >= local.time);
const selected = useLive ? live : local;
const source = useLive ? 'deployed' : refreshed ? 'refreshed' : 'repository';
const deploy = !(process.env.GITHUB_EVENT_NAME === 'schedule' && !refreshed && useLive);

if (useLive) {
  await mkdir('public/data', { recursive: true });
  const temporary = path + '.tmp-' + process.pid;
  try {
    await writeFile(temporary, live.bytes);
    await rename(temporary, path);
  } finally {
    await rm(temporary, { force: true });
  }
}

const stamp = new Date(selected.time).toISOString();
if (!refreshed) console.warn('::warning::GitHub refresh failed. Using a validated saved calendar.');
console.log(`Selected ${source} calendar fetched at ${stamp}.`);
if (!deploy) console.log('Scheduled release skipped. Hosting already serves the newest validated calendar.');
await appendFile(process.env.GITHUB_OUTPUT, `deploy=${deploy}\nsource=${source}\n`);
