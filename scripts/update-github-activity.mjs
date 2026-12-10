import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSnapshot } from '../src/lib/github-activity.js';

const output = fileURLToPath(new URL('../public/data/github-activity.json', import.meta.url));
const token = process.env.ACTIVITY_TOKEN;

class RefreshError extends Error {}

if (!token) {
  console.error('Missing activity credential. Configure ACTIVITY_TOKEN in the repository Actions secrets or local environment.');
  process.exitCode = 1;
} else {
  try {
    const end = new Date();

    const start = new Date(end);
    start.setUTCHours(0, 0, 0, 0);
    start.setUTCFullYear(start.getUTCFullYear() - 1);
    start.setUTCDate(start.getUTCDate() + 1);
    const query = `query Activity($login: String!, $from: DateTime!, $to: DateTime!) {
      viewer { login }
      user(login: $login) {
        login
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount contributionLevel } }
          }
        }
      }
    }`;
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { login: 'akrathor18', from: start.toISOString(), to: end.toISOString() } }),
      signal: AbortSignal.timeout(15000),
    }).catch(() => { throw new RefreshError('GitHub network request failed or timed out.'); });
    if (response.status === 429 || response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0') {
      throw new RefreshError('GitHub rate limit reached. Retry later.');
    }
    if (response.status === 401 || response.status === 403) {
      throw new RefreshError('GitHub denied access. Check token expiration, permissions and rate limits.');
    }
    if (!response.ok) throw new RefreshError(`GitHub request failed with HTTP ${response.status}.`);
    if (response.headers.get('x-oauth-scopes')?.trim() !== 'read:user') {
      throw new RefreshError('Use an owner classic token scoped only to read:user.');
    }
    const body = await response.json();
    if (body.errors?.length) {
      const limited = body.errors.some(error => error?.type === 'RATE_LIMITED');
      throw new RefreshError(limited ? 'GitHub rate limit reached. Retry later.' : 'GitHub GraphQL returned errors.');
    }
    const calendar = body.data?.user?.contributionsCollection?.contributionCalendar;
    if (body.data?.viewer?.login !== 'akrathor18' || body.data?.user?.login !== 'akrathor18' || !calendar) throw new RefreshError('GitHub returned no verified contribution calendar.');
    const weeks = calendar.weeks.map(week => week.contributionDays.map(day => ({
      date: day.date,
      count: day.contributionCount,
      level: day.contributionLevel,
    })));
    const snapshot = {
      schemaVersion: 1,
      username: 'akrathor18',
      profileUrl: 'https://github.com/akrathor18',
      range: { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) },
      fetchedAt: new Date().toISOString(),
      totalContributions: calendar.totalContributions,
      weeks,
    };
    try {
      validateSnapshot(snapshot);
    } catch {
      throw new RefreshError('GitHub returned an invalid or incomplete snapshot.');
    }
    await mkdir(dirname(output), { recursive: true });
    const temporary = output + `.tmp-${process.pid}`;
    try {
      await writeFile(temporary, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'w' });
      await rename(temporary, output);
    } finally {
      await rm(temporary, { force: true });
    }
    console.log(`Validated and wrote GitHub activity snapshot (${Buffer.byteLength(JSON.stringify(snapshot))} bytes).`);
  } catch (error) {
    console.error(`GitHub activity refresh failed: ${error instanceof RefreshError ? error.message : 'Invalid API response or snapshot write failure.'}`);
    try {
      const previous = JSON.parse(await readFile(output, 'utf8'));
      validateSnapshot(previous);
      console.error('Retained the previous valid snapshot.');
    } catch {
      console.error('No previous valid snapshot is available.');
    }
    process.exitCode = 1;
  }
}
