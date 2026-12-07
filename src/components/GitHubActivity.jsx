import { ArrowUpRight, Github } from 'lucide-react';
import { githubProfileUrl, isSnapshotStale, summarizeContributions } from '../lib/github-activity';

const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
const labels = ['No contributions', 'Low activity', 'Some activity', 'More activity', 'Highest activity'];

function dayLabel(day) {
  const date = new Date(day.date + 'T12:00:00Z').toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
  return day.count === 0 ? `No contributions on ${date}` : `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${date}`;
}

function ActivityGrid({ snapshot, recent = false }) {
  const weeks = recent ? snapshot.weeks.slice(-12) : snapshot.weeks;
  const days = weeks.flat();
  const first = new Date(weeks[0][0].date + 'T12:00:00Z');
  return <div className="gh-grid-scroll" tabIndex={0} aria-label={recent ? 'Recent twelve weeks of GitHub contributions' : 'GitHub contribution calendar'}>
    <div className="gh-calendar" style={{ '--week-count': weeks.length }}>
      <div className="gh-months" aria-hidden="true">{weeks.map((week, i) => {
        const date = new Date(week[0].date + 'T12:00:00Z');
        return <span key={week[0].date} style={{ gridColumn: i + 1 }}>{date.getUTCDate() <= 7 ? date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }) : ''}</span>;
      })}</div>
      <div className="gh-weeks">{weeks.map((week, i) => <div className="gh-week" key={week[0].date} style={{ gridColumn: i + 1 }}>
        {week.map(day => <span key={day.date} className="gh-day" data-level={day.level} aria-label={dayLabel(day)} title={dayLabel(day)} />)}
      </div>)}</div>
    </div>
    <span className="sr-only">Calendar starts {first.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })}.</span>
  </div>;
}

function Unavailable() {
  return <div className="gh-unavailable"><Github aria-hidden="true"/><h3>Contribution activity unavailable</h3><p>A verified contribution snapshot has not been generated yet.</p><a href={githubProfileUrl} target="_blank" rel="noopener noreferrer">View GitHub Profile <ArrowUpRight aria-hidden="true"/></a></div>;
}

export default function GitHubActivity({ snapshot }) {
  return <section id="github-activity" tabIndex={-1} aria-labelledby="github-activity-heading" className="profile-section">
    <div className="site-container">
      <h2 id="github-activity-heading" className="profile-heading">GitHub <span>Activity</span></h2>
      <p className="gh-description">A calendar of contributions recorded on my GitHub profile.</p>
      {!snapshot ? <Unavailable/> : <Activity snapshot={snapshot}/>}
    </div>
  </section>;
}

function Activity({ snapshot }) {
  const stale = isSnapshotStale(snapshot);
  const summary = summarizeContributions(snapshot.weeks.flat());
  const fetched = new Date(snapshot.fetchedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }) + ' IST';
  return <div className="gh-panel">
    <header className="gh-profile"><a href={githubProfileUrl} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true"/> <span>@akrathor18</span> <ArrowUpRight aria-hidden="true"/></a><span>{stale ? 'Snapshot may be outdated' : 'Contribution snapshot'}</span></header>
    <dl className="gh-stats"><div><dt>Total contributions</dt><dd>{summary.totalContributions.toLocaleString()}</dd></div><div><dt>Active days</dt><dd>{summary.activeDays.toLocaleString()}</dd></div><div><dt>Longest streak</dt><dd>{summary.longestStreak} days</dd></div></dl>
    <div className="gh-range"><span>Full date range · {snapshot.range.start} to {snapshot.range.end}</span><span>Last updated {fetched}</span></div>
    <div className="gh-desktop-calendar"><ActivityGrid snapshot={snapshot}/></div>
    <div className="gh-mobile-calendar"><p>Recent 12 weeks · annual statistics above use the full date range.</p><ActivityGrid snapshot={snapshot} recent/></div>
    <div className="gh-legend" aria-label="Contribution intensity legend">Less {levels.map((level, i) => <span key={level} className="gh-day" data-level={level} aria-label={labels[i]}/>)} More</div>
    <details className="gh-date-list"><summary>Browse daily contribution counts</summary><ul>{snapshot.weeks.flat().map(day=><li key={day.date}>{dayLabel(day)}</li>)}</ul></details>
    <p className="gh-refresh" aria-live="polite">{stale ? `Showing the last valid snapshot from ${fetched}. Refresh it with the documented manual command.` : `Data fetched ${fetched}.`}</p>
  </div>;
}
