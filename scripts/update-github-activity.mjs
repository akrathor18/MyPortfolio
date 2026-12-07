import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSnapshot } from '../src/lib/github-activity.js';

const output = fileURLToPath(new URL('../public/data/github-activity.json', import.meta.url));
const token = process.env.GITHUB_ACTIVITY_TOKEN;

if (!token) {
  console.error('Set GITHUB_ACTIVITY_TOKEN in the local process environment before refreshing GitHub activity.');
  process.exitCode = 1;
} else {
  try {
    const end = new Date();
    end.setUTCHours(0, 0, 0, 0);
    const start = new Date(end);
    start.setUTCFullYear(start.getUTCFullYear() - 1);
    start.setUTCDate(start.getUTCDate() + 1);
    const query = `query Activity($login: String!, $from: DateTime!, $to: DateTime!) {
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
    });
    if (!response.ok) throw new Error(`GitHub request failed with HTTP ${response.status}.`);
    const body = await response.json();
    if (body.errors?.length) throw new Error('GitHub GraphQL returned errors.');
    const calendar = body.data?.user?.contributionsCollection?.contributionCalendar;
    if (body.data?.user?.login !== 'akrathor18' || !calendar) throw new Error('GitHub returned no verified contribution calendar.');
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
    validateSnapshot(snapshot);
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
    console.error(`GitHub activity refresh failed: ${error.message}`);
    try {
      const previous = JSON.parse(await readFile(output, 'utf8'));
      validateSnapshot(previous);
      console.error(`Retained the previous valid snapshot fetched at ${previous.fetchedAt}.`);
    } catch {
      console.error('No previous valid snapshot is available. The portfolio will show the unavailable state.');
    }
    process.exitCode = 1;
  }
}
