import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { FaReact, FaNodeJs } from 'react-icons/fa';

const icons = { React: FaReact, 'Node.js': FaNodeJs };
const tracking = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function moveSpotlight(event) {
  if (event.pointerType !== 'mouse' || !window.matchMedia(tracking).matches) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', (event.clientX - bounds.left) + 'px');
  card.style.setProperty('--spot-y', (event.clientY - bounds.top) + 'px');
}

export default function ProjectCard({ project, activeFilter, onFilter, compact = false }) {
  const { id, title, year, role, description, features, technologies, links, number } = project;
  const shot = project.screenshots.find(s => s.id === 'chat-window') ?? project.screenshots[0];
  return (
    <article className={'showcase-card' + (compact ? ' showcase-compact' : '')} onPointerMove={moveSpotlight}>
      <div className="showcase-preview">
        <div className="showcase-tab"><span aria-hidden="true" className="showcase-dots">● ● ●</span>{title}<span>PROJECT / {number}</span></div>
        <div className="showcase-screen"><Image unoptimized loading="lazy" src={'/Projects/previews/' + id + '.webp'} alt={title + ' — ' + shot.title} width={shot.width} height={shot.height} /></div>
      </div>
      <div className="showcase-body">
        <p className="showcase-meta">{year} · {role}{compact && project.stats?.duration && ' · ' + project.stats.duration}</p>
        <h3>{title}</h3><p className="showcase-summary">{description}</p>
        {!compact && <div><h4>Key features</h4><ul>{features.slice(0, 3).map(f => <li key={f}>{f}</li>)}</ul></div>}
        <div><h4>Tech stack</h4><div className="showcase-tags">{technologies.map(tech => {
          const Icon = icons[tech];
          return <button key={tech} type="button" aria-pressed={activeFilter === tech} onClick={() => onFilter(tech)}>{Icon && <Icon aria-hidden="true" />}{tech}</button>;
        })}</div></div>
        <div className="showcase-actions">
          <Link href={'/projects/' + id} aria-label={title + ' case study'}>Case Study <ArrowUpRight /></Link>
          {links.github && <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label={title + ' on GitHub'}><Github />GitHub</a>}
          {links.live && <a href={links.live} target="_blank" rel="noopener noreferrer" aria-label={title + ' live demo'}><ExternalLink />Live Demo</a>}
        </div>
      </div>
    </article>
  );
}
