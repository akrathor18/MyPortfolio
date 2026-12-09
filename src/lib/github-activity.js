export const githubUsername = 'akrathor18';
export const githubProfileUrl = 'https://github.com/akrathor18';
export const activityFreshnessDays = 14;

const levels = new Set(['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']);
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function validDate(value) {
  if (typeof value !== 'string' || !datePattern.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export function validateSnapshot(data, now = Date.now()) {
  if (!data || data.schemaVersion !== 1 || data.username !== githubUsername || data.profileUrl !== githubProfileUrl) throw new Error('Unsupported activity snapshot identity or schema.');
  if (!validDate(data.range?.start) || !validDate(data.range?.end) || data.range.start > data.range.end) throw new Error('Invalid activity date range.');
  if (!Number.isInteger(Date.parse(data.fetchedAt)) || Date.parse(data.fetchedAt) > now) throw new Error('Invalid snapshot retrieval timestamp.');
  if (!Number.isSafeInteger(data.totalContributions) || data.totalContributions < 0 || !Array.isArray(data.weeks) || !data.weeks.length) throw new Error('Invalid activity aggregate or calendar.');

  const seen = new Set();
  let previous = '';
  let previousWeekLast = null;
  let total = 0;
  for (const week of data.weeks) {
    if (!Array.isArray(week) || !week.length || week.length > 7) throw new Error('Invalid calendar week.');
    if (previousWeekLast && (new Date(week[0].date + 'T00:00:00Z').getUTCDay() !== 0)) throw new Error('Calendar week does not begin on Sunday.');
    for (const day of week) {
      if (!validDate(day.date) || day.date < data.range.start || day.date > data.range.end || day.date <= previous || seen.has(day.date)) throw new Error('Invalid, duplicate, or unordered calendar date.');
      if (!Number.isSafeInteger(day.count) || day.count < 0 || !levels.has(day.level)) throw new Error('Invalid contribution count or intensity.');
      if (previous && day.date !== addDays(previous, 1)) throw new Error('Calendar contains a missing date.');
      seen.add(day.date);
      previous = day.date;
      total += day.count;
    }
    if (previousWeekLast && week[0].date !== addDays(previousWeekLast, 1)) throw new Error('Calendar weeks contain a missing date.');
    previousWeekLast = week.at(-1).date;
  }
  if (data.weeks[0][0].date !== data.range.start || previous !== data.range.end) throw new Error('Calendar does not cover the requested range.');
  if (total !== data.totalContributions || data.weeks.length < 2 || data.weeks.some((week, index) => index > 0 && index < data.weeks.length - 1 && week.length !== 7)) throw new Error('Calendar total or week boundaries do not validate.');
  return data;
}

function addDays(value, count) {
  const date = new Date(value + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

export function summarizeContributions(days) {
  let activeDays = 0;
  let longestStreak = 0;
  let streak = 0;
  let previous = null;
  for (const { date, count } of days) {
    if (!Number.isSafeInteger(count) || count < 0 || !validDate(date) || previous && date <= previous) throw new Error('Daily contributions must be valid, nonnegative, and chronologically ordered.');
    if (count > 0) {
      activeDays++;
      streak = previous && (Date.parse(date + 'T00:00:00Z') - Date.parse(previous + 'T00:00:00Z')) === 86400000 ? streak + 1 : 1;
      longestStreak = Math.max(longestStreak, streak);
      previous = date;
    } else {
      streak = 0;
      previous = date;
    }
  }
  return { totalContributions: days.reduce((sum, day) => sum + day.count, 0), activeDays, longestStreak };
}

export function isSnapshotStale(snapshot, now = Date.now()) {
  return now - Date.parse(snapshot.fetchedAt) > activityFreshnessDays * 86400000;
}

export async function readActivitySnapshot(path, now = Date.now()) {
  const { readFile } = await import('node:fs/promises');
  try {
    const snapshot = JSON.parse(await readFile(path, 'utf8'));
    return { snapshot: validateSnapshot(snapshot, now), stale: isSnapshotStale(snapshot, now) };
  } catch {
    return null;
  }
}
