import Link from 'next/link';
import { ArrowRight, CodeXml, Download, Github, Linkedin, Mail, Pause, Play } from 'lucide-react';
import { FaReact, FaNodeJs } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiMongodb, SiPostgresql } from 'react-icons/si';
import { projects } from '../data/projects';

const technologies = [
  ['react', FaReact],
  ['next', SiNextdotjs],
  ['node', FaNodeJs],
  ['mongo', SiMongodb],
  ['postgres', SiPostgresql],
];

const profileLines = [
  <><b>const</b> <i>developer</i> = {'{'}</>,
  <>  name: <em>{'"Ashish Kumar"'}</em>,</>,
  <>  role: <em>{'"Full Stack Developer"'}</em>,</>,
  <>  stack: [</>,
  <>    <em>{'"React"'}</em>, <em>{'"Next.js"'}</em>,</>,
  <>    <em>{'"Node.js"'}</em>, <em>{'"Express"'}</em>,</>,
  <>    <em>{'"MongoDB"'}</em>, <em>{'"PostgreSQL"'}</em></>,
  <>  ],</>,
  <>  focus: <em>{'"Scalable Web Apps"'}</em>,</>,
  <>  openToWork: <b>true</b></>,
  <>{'};'}</>,
];

function DeveloperIllustration() {
  return (
    <div className="developer-stage">
      <svg aria-hidden="true" className="developer-orbit" viewBox="0 0 640 420" fill="none">
        <defs>
          <linearGradient id="hero-orbit" x1="32" y1="330" x2="609" y2="112" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--accent-teal)" stopOpacity=".05" />
            <stop offset=".64" stopColor="var(--accent-foreground)" />
            <stop offset="1" stopColor="var(--accent-teal)" stopOpacity=".45" />
          </linearGradient>
        </defs>
        <path d="M10 219 A310 95 0 0 1 630 219" transform="rotate(-24 320 219)" stroke="url(#hero-orbit)" strokeWidth="1.6" />
      </svg>
      <div className="developer-editor">
        <div className="developer-editor-bar">
          <span className="developer-window-dots"><span /><span /><span /></span>
          <span className="developer-file"><SiTypescript aria-hidden="true" size={16} /> developer.ts</span>
          <label className="developer-motion" title="Pause decorative motion">
            <input type="checkbox" className="sr-only" aria-label="Pause decorative motion" />
            <Pause size={14} aria-hidden="true" /><Play size={14} aria-hidden="true" />
          </label>
        </div>
        <ol className="developer-code">
          {profileLines.map((code, index) => (
            <li key={index} style={{ "--line": index }}><span aria-hidden="true">{index + 1}</span><code>{code}{index === profileLines.length - 1 && <span className="developer-cursor" aria-hidden="true" />}</code></li>
          ))}
        </ol>
        <div className="developer-status"><span>Available for opportunities</span><span>TypeScript</span></div>
      </div>
      <svg aria-hidden="true" className="developer-orbit developer-orbit-front" viewBox="0 0 640 420" fill="none">
        <g transform="rotate(-24 320 219)">
          <path d="M630 219 A310 95 0 0 1 10 219" stroke="url(#hero-orbit)" strokeWidth="1.6" />
          <circle cx="445" cy="306" r="6" fill="var(--accent-foreground)" />
        </g>
      </svg>
      {technologies.map(([name, Icon], index) => (
        <span key={name} aria-hidden="true" style={{ "--tile": index }} className={`developer-tile developer-tile-${name}`}><span className="developer-badge"><Icon /></span></span>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="creative-hero">
      <div className="site-container creative-hero-grid">
        <div className="min-w-0">
          <p className="hero-greeting font-mono">Hi, I’m <span className="creative-accent">Ashish Kumar</span></p>
          <h1 id="hero-heading" className="creative-title">
            Full-Stack <span>Developer
              <svg width="205" height="18" viewBox="0 0 205 18" fill="none" aria-hidden="true">
                <path d="M2 12C56 5 144-1 202 5c-42 1-99 6-141 11 30-7 63-10 90-11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="hero-introduction text-body text-secondary-foreground">
            I build web applications with React, Next.js, and Node.js, connecting interfaces to
            APIs and databases such as MongoDB and PostgreSQL.
          </p>
          <div className="hero-actions">
            <Link href="#projects" className="hero-primary">
              <CodeXml size={18} aria-hidden="true" /> View My Work <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <div className="site-resume">
          <a
            href="https://raw.githubusercontent.com/akrathor18/Resume/main/Ashish%20Kumar%20Resume.pdf"
            download="Ashish Resume.pdf"
            className="group px-8 py-3 bg-primary/10 border border-primary/30 text-primary font-semibold rounded-lg hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
            Download Resume
          </a>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="https://github.com/akrathor18" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="shell-icon-action border border-control-border"><Github size={20} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/ashishkumartech" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="shell-icon-action border border-control-border"><Linkedin size={20} aria-hidden="true" /></a>
            <Link href="#contact" aria-label="Contact" className="shell-icon-action border border-control-border"><Mail size={20} aria-hidden="true" /></Link>
            <span className="text-caption text-muted-foreground">Chandigarh, India</span>
          </div>
        </div>
        <div className="min-w-0">
          <DeveloperIllustration />
          <div className="developer-highlights">
            <Link href="#projects"><CodeXml aria-hidden="true" /><span><strong>{projects.length}</strong> Projects</span></Link>
            <span className="developer-focus">Frontend · APIs · Data</span>
            <a href="https://github.com/akrathor18" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" /><span>On GitHub</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
