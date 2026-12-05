'use client';

import { Lightbulb, Brain, MapPin, GraduationCap, Rocket } from 'lucide-react';

const traits = [
  {
    icon: Lightbulb,
    title: 'Product Development',
    description: 'I build features across the frontend, API, and database, from the first user action through to the stored result.',
  },
  {
    icon: Brain,
    title: 'Problem-Solving',
    description: 'I trace issues across the application and use what I learn to improve the implementation.',
  },
  {
    icon: Rocket,
    title: 'Continuous Learning',
    description: 'I use my projects to explore real-time messaging, authentication, and relational data modeling.',
  },
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="py-20 px-6 bg-background relative">
      {/* Section Separator Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 id="about-heading" className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground">
            Full-stack web development
          </p>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left — Personal story */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-5">Education and Training</h3>

            {/* Identity pills */}
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-primary/10 border border-primary/25 rounded-full text-primary">
                <MapPin className="w-3.5 h-3.5" />
                Chandigarh, India
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-card border border-border rounded-full text-muted-foreground">
                <GraduationCap className="w-3.5 h-3.5" />
                Diploma in Computer Science Engineering
              </span>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              I completed my Diploma in Computer Science Engineering in 2026 at Chandigarh
              College of Engineering and Technology (Diploma Wing), with 81.9% overall.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I completed approximately six months of industrial training at IndyBytes in Mohali.
              My focus is full-stack web development, from building interfaces to designing APIs
              and working with databases.
            </p>
          </div>

          {/* Right — Trait cards */}
          <div className="space-y-4">
            {traits.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group hover:shadow-lg hover:scale-105 transform"
              >
                <h4 className="text-base font-semibold text-primary mb-1.5 flex items-center gap-2">
                  <Icon className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  {title}
                </h4>
                <p className="text-muted-foreground text-sm group-hover:text-foreground transition-colors duration-300 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Separator Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </section>
  );
}
