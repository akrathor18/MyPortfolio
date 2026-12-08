import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Layers, Workflow, Monitor, Github, ExternalLink, Database, Code2, Server } from 'lucide-react';
import { FaReact, FaNodeJs } from 'react-icons/fa';
import ArchitectureFigure from './ArchitectureFigure';
import ImagesPreview from './ImagesPreview';

const featureIcons = [BookOpen, Workflow, Monitor];
const stackIcons = { React: FaReact, 'Node.js': FaNodeJs, MongoDB: Database, SQLite: Database, PostgreSQL: Database, Redis: Server };

export default function CaseStudy({ project, study, previous, next, techLinks }) {
  const cover = project.screenshots.find(shot => shot.id === 'chat-window') ?? project.screenshots[0];
  const technologies = [...new Set([...project.technologies, ...study.extraTech])];
  return <main id="main-content" tabIndex={-1} className="case-study">
    <div className="cs-wrap">
      <Link className="cs-return" href="/#projects"><ArrowLeft /> Back to Projects</Link>
      <header className="cs-hero">
        <div>
          <p className="cs-label">{study.category} / Case study</p>
          <h1>{project.title}</h1>
          <p className="cs-lead">{project.description}</p>
          <p className="cs-techline">{technologies.slice(0, 3).join(' · ')}</p>
          <div className="cs-actions">
            <a href={project.links.live} target="_blank" rel="noopener noreferrer"><ExternalLink /> Live demo</a>
            <a href={project.links.github} target="_blank" rel="noopener noreferrer"><Github /> Source code</a>
          </div>
        </div>
        <figure className="cs-cover"><figcaption><Monitor size={16} /> {project.title} / {cover.title}</figcaption>
          <Image src={'/Projects/previews/' + project.id + '.webp'} width={cover.width} height={cover.height} alt={cover.description} unoptimized loading="eager" />
        </figure>
      </header>
      <dl className="cs-meta">{Object.entries({Year: project.year, Role: project.role, Duration: project.stats.duration, Team: project.stats.teamSize, Status: project.stats.status}).map(([key,value]) =>
        <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>

      <section className="cs-section cs-overview"><h2>Project overview</h2>
        <p>{project.longDescription}</p><h3>The problem</h3><p>{project.problem}</p><h3>The solution</h3><p>{project.solution}</p>
      </section>
      <section className="cs-section"><h2>Key features</h2><div className="cs-features">
        {study.featureCards.map(([title,body], i) => {
          const Icon = featureIcons[i];
          return <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>;
        })}
      </div></section>
      <section className="cs-section"><h2>System architecture</h2><ArchitectureFigure flow={study.flow} caption={study.caption}/></section>
      <section className="cs-section cs-decisions"><h2>Engineering decisions</h2>{study.decisions.map(([title,body]) =>
        <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        <details><summary>Development notes and responsibilities</summary><p>{project.whyBuilt}</p>
          {[['Responsibilities', project.responsibilities], ['Implementation challenges', project.challenges], ['Lessons learned', project.learnings], ['Feature inventory', project.features]].map(([label, items]) =>
            <div key={label}><h3>{label}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
        </details>
      </section>
      <section className="cs-section"><h2>Technology stack</h2><ul className="cs-stack">
        {technologies.map(name => {
          const Icon = stackIcons[name] ?? (name.includes('Express') ? Server : Code2);
          const label = <><Icon size={17} aria-hidden="true"/>{name}</>;
          return <li key={name}>{techLinks[name] ? <a href={techLinks[name]} target="_blank" rel="noopener noreferrer">{label}</a> : <span>{label}</span>}</li>;
        })}
      </ul></section>
      <ImagesPreview screenshots={project.screenshots} />
      <nav className="cs-section cs-neighbors" aria-label="Adjacent case studies">
        {previous && <Link href={'/projects/' + previous.id}><ArrowLeft/><span><small>Previous project</small>{previous.title}</span></Link>}
        {next && <Link href={'/projects/' + next.id}><span><small>Next project</small>{next.title}</span><ArrowRight/></Link>}
      </nav>
      <div className="cs-exits"><Link href="/#projects"><Layers/>All projects</Link><Link href="/#contact">Get in touch <ArrowRight/></Link></div>
    </div>
  </main>;
}
