'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { LayoutGrid, Clock } from 'lucide-react';
import { projectsData } from '../data/projects';
import ProjectTimeline from './ProjectTimeline';

const records = projectsData.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, '0'),
    technologies: [...new Set(project.technologies.map(tech => tech === 'Express' ? 'Express.js' : tech))],
}));
const allTechs = ['All', ...Array.from(new Set(records.flatMap(p => p.technologies))).sort()];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [view, setView] = useState('grid'); // 'grid' | 'timeline'

    const filtered = activeFilter === 'All' ? records : records.filter(p => p.technologies.includes(activeFilter));
    const renderCard = (project, compact = false) => <ProjectCard key={project.id} project={project} compact={compact} activeFilter={activeFilter} onFilter={setActiveFilter} />;

    return (
        <section id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="relative border-t border-border bg-background py-[var(--section-gap)]">
            <div className="site-container">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                    <div>
                        <h2 id="projects-heading" className="text-4xl md:text-5xl font-bold text-foreground mb-3">
                            Featured <span className="creative-accent">Projects</span>
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            A collection of projects I&apos;ve built and learned from
                        </p>
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center gap-1 bg-card border border-border rounded-lg p-1 self-start sm:self-auto flex-shrink-0">
                        <button
                            aria-pressed={view === 'grid'} onClick={() => setView('grid')}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                view === 'grid'
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                            Grid
                        </button>
                        <button
                            aria-pressed={view === 'timeline'} onClick={() => setView('timeline')}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                                view === 'timeline'
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            <Clock className="w-4 h-4" />
                            Timeline
                        </button>
                    </div>
                </div>

                {/* Tech Filter Bar */}
                <div className="mb-8">
                    <div className="flex flex-wrap gap-2">
                        {allTechs.map((tech) => (
                            <button
                                key={tech} aria-pressed={activeFilter === tech}
                                onClick={() => setActiveFilter(tech)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                                    activeFilter === tech
                                        ? 'bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20'
                                        : 'bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                                }`}
                            >
                                {tech}
</button>
                        ))}
                    </div>
                    {activeFilter !== 'All' && (
                        <p className="mt-3 text-sm text-muted-foreground">
                            Showing{' '}
                            <span className="text-primary font-semibold">{filtered.length}</span>{' '}
                            project{filtered.length !== 1 ? 's' : ''} using{' '}
                            <span className="text-primary font-semibold">{activeFilter}</span>
                        </p>
                    )}
                </div>

                {/* Views */}
                {view === 'timeline' ? (
                    <ProjectTimeline projects={filtered} renderCard={renderCard} />
                ) : (
                    <>
                        {filtered.length === 0 ? (
                            <div className="text-center py-24 text-muted-foreground">
                                <p className="text-lg">No projects match this filter.</p>
                            </div>
                        ) : (
                            <div className="showcase-grid">{filtered.map(project => renderCard(project))}</div>
                        )}
                    </>
                )}
            </div>

            {/* Section Separator Bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </section>
    );
}
