import { BriefcaseBusiness, MapPin } from 'lucide-react';

const entries = [{
  organization: 'IndyBytes',
  location: 'Mohali, Punjab',
  year: '2026',
  duration: 'Approximately six months',
  overview: 'I completed industrial training in web development at IndyBytes.',
}];

export default function Experience() {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-heading" className="profile-section">
      <div className="site-container">
        <h2 id="experience-heading" className="profile-heading">Professional <span>Experience</span></h2>
        {entries.map(entry => (
          <article key={entry.organization + entry.year} className="training-entry">
            <div>
              <p className="training-label"><BriefcaseBusiness size={20} aria-hidden="true" /> Industrial training</p>
              <h3>{entry.organization}</h3>
              <p>{entry.overview}</p>
            </div>
            <div className="training-meta">
              <p><time>{entry.year}</time> · {entry.duration}</p>
              <p><MapPin size={16} aria-hidden="true" /> {entry.location}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
