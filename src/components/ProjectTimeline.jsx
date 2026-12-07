'use client';


import { Calendar } from 'lucide-react';

export default function ProjectTimeline({ projects, renderCard }) {
    // Group projects by year (newest first)
    const sorted = [...projects].sort((a, b) => {
        const yearA = parseInt((a.year || '0').split('–').pop());
        const yearB = parseInt((b.year || '0').split('–').pop());
        return yearB - yearA;
    });

    // Build year groups
    const groups = [];
    sorted.forEach((project) => {
        const year = project.year || 'Unknown';
        const last = groups[groups.length - 1];
        if (last && last.year === year) {
            last.projects.push(project);
        } else {
            groups.push({ year, projects: [project] });
        }
    });

    if (projects.length === 0) {
        return (
            <div className="text-center py-24 text-muted-foreground">
                <p className="text-lg">No projects match this filter.</p>
            </div>
        );
    }

    return (
        <div className="relative">
            {groups.map((group) => (
                <div key={group.year} className="mb-12">
                    {/* Year Label */}
                    <div className="flex items-center gap-4 mb-8">
                        <div className="flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span className="text-sm font-bold text-primary font-mono">{group.year}</span>
                        </div>
                        <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
                    </div>

                    {/* Projects in this year group */}
                    <div className="relative ml-4 md:ml-8">
                        {/* Vertical line */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent-border)] via-[var(--accent-border)] to-transparent" />

                        <div className="space-y-6">
                            {group.projects.map((project) => (
                                <div key={project.id} className="relative flex gap-6 md:gap-8 pl-8 md:pl-12">
                                    {/* Timeline dot */}
                                    <div className="absolute left-0 top-6 w-2.5 h-2.5 rounded-full bg-[var(--accent-foreground)] border-2 border-background shadow-[0_0_8px] shadow-primary/50 -translate-x-[4px]" />

                                    {renderCard(project, true)}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
