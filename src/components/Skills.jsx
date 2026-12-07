import { Code, Server, Database, Wrench, Globe, Star } from 'lucide-react';
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa';
import { RiFirebaseFill } from 'react-icons/ri';
import {
  SiHtml5,
  SiCss3,
  SiRedis,
  SiDocker,
  SiVercel,
  SiCloudinary,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiPostman,
  SiExpress,
  SiRender,
  SiPostgresql,
  SiPrisma,
  SiSocketdotio,
} from 'react-icons/si';

  const skillIcons = {
    HTML: SiHtml5,
    CSS: SiCss3,
    'React.js': FaReact,
    'Next.js': SiNextdotjs,
    'Tailwind CSS': SiTailwindcss,
    JavaScript: SiJavascript,
    TypeScript: SiTypescript,
    'Node.js': FaNodeJs,
    'Express.js': SiExpress,
    'REST APIs': Globe,
    'JWT authentication': Wrench,
    'Socket.IO': SiSocketdotio,
    MongoDB: SiMongodb,
    Redis: SiRedis,
    Mongoose: Database,
    PostgreSQL: SiPostgresql,
    Prisma: SiPrisma,
    Git: FaGitAlt,
    GitHub: FaGithub,
    Docker: SiDocker,
    Postman: SiPostman,
    Firebase: RiFirebaseFill,
    Render: SiRender,
    Vercel: SiVercel,
    Cloudinary: SiCloudinary,
  };

  const skillDescriptions = {
    HTML: 'Semantic page structure',
    CSS: 'Styling and responsive layouts',
    'React.js': 'Component-based user interfaces',
    'Next.js': 'React framework with server-side rendering and routing',
    'Tailwind CSS': 'Utility-first CSS framework for rapid UI development',
    JavaScript: 'Core language for web development',
    TypeScript: 'Superset of JavaScript with static typing for better code quality',
    'Node.js': 'JavaScript runtime for building backend services',
    'Express.js': 'Minimalist web framework for Node.js',
    'JWT authentication': 'Token-based authentication for securing APIs',
    'REST APIs': 'RESTful architecture for client–server communication',
    'Socket.IO': 'Library for building real-time applications using WebSockets',
    MongoDB: 'NoSQL document-based database',
    Redis: 'Caching and rate limiting',
    Mongoose: 'ODM library for MongoDB schema modeling',
    PostgreSQL: 'Advanced open-source relational database',
    Prisma: 'Next-generation ORM for Node.js and TypeScript',
    Git: 'Distributed version control system',
    GitHub: 'Code hosting and collaboration platform',
    Docker: 'Application containers',
    Postman: 'API testing and debugging tool',
    Firebase: 'Frontend hosting and deployment platform',
    Render: 'Deploying backend services',
    Vercel: 'Deploying Next.js applications',
    Cloudinary: 'Storing and delivering media',
  };

  // Core skills — large featured cards
  const coreCategories = [
    {
      category: 'Frontend',
      icon: Code,
      label: 'Core',
      description: 'Responsive web interfaces',
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      icon: Server,
      label: 'Core',
      description: 'APIs, authentication, and real-time features',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'JWT authentication'],
    },
  ];

  // Secondary skills — compact supporting cards
  const secondaryCategories = [
    {
      category: 'Database and ORM',
      icon: Database,
      skills: ['MongoDB', 'PostgreSQL', 'Redis', 'Mongoose', 'Prisma'],
    },
    {
      category: 'Tools and Deployment',
      icon: Wrench,
      skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Firebase', 'Render', 'Vercel', 'Cloudinary'],
    },
  ];

function SkillItem({ skill, large }) {
  const Icon = skillIcons[skill];
  return (
    <li>
      <details className="skill-detail">
        <summary>
          <span className={large ? 'skill-icon core-icon' : 'skill-icon'}><Icon aria-hidden="true" /></span>
          <span>{skill}</span>
        </summary>
        <p>{skillDescriptions[skill]}</p>
      </details>
    </li>
  );
}

export default function Skills() {
  return (
    <div className="profile-section relative">
      {/* Section Separator Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="site-container">
        {/* Section Header */}
        <div className="mb-8">
          <h2 id="skills-heading" className="profile-heading">Technical <span>Skills</span></h2>
          <p className="text-lg text-muted-foreground">Technologies and tools I work with</p>
        </div>

        {/* ── CORE SKILLS — Featured large cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {coreCategories.map((group) => {
            const IconComponent = group.icon;
            return (
              <div
                key={group.category}
                className="relative bg-card border border-primary/25 rounded-xl p-6 hover:border-primary/60  transition-all duration-300 group cursor-default overflow-visible"
              >
                {/* Gradient accent bar at top */}
                <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl bg-gradient-to-r from-[var(--accent-border)] via-[var(--accent-muted)] to-transparent" />

                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    {/* Large icon circle */}
                    <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary/25  transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-primary  transition-transform duration-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {group.category}
                      </h3>
                      <p className="text-xs text-muted-foreground">{group.description}</p>
                    </div>
                  </div>
                  {/* Core badge */}
                  <span className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold bg-primary/10 border border-primary/30 rounded-full text-primary">
                    <Star className="w-3 h-3 fill-primary" />
                    Core
                  </span>
                </div>

                {/* Skills list — larger icons */}
                <ul className="grid grid-cols-2 gap-y-2 gap-x-2">
                  {group.skills.map((skill, i) => (
                    <SkillItem key={i} skill={skill} large={true} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* ── SECONDARY SKILLS — Compact cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryCategories.map((group) => {
            const IconComponent = group.icon;
            return (
              <div
                key={group.category}
                className="bg-card border border-border rounded-xl p-5 hover:border-primary/40  transition-all duration-300 group cursor-default overflow-visible"
              >
                {/* Header — smaller, muted */}
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-muted/50 border border-border flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                    <IconComponent className="w-4 h-4 text-muted-foreground group-hover:text-primary  transition-all duration-300" />
                  </div>
                  <h3 className="text-base font-semibold text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    {group.category}
                  </h3>
                </div>

                {/* Skills list — standard icons */}
                <ul className="grid grid-cols-2 gap-y-2 gap-x-2">
                  {group.skills.map((skill, i) => (
                    <SkillItem key={i} skill={skill} large={false} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section Separator Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </div>
  );
}
