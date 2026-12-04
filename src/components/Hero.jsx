'use client';

import Link from 'next/link';
import { ChevronDown, Code2, ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-background relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <AnimatedBackground />
      <div className="max-w-3xl mx-auto text-center relative z-10">

        {/* Location */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          {/* Location badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-full hover:bg-primary/20 transition-all duration-300 group cursor-default">
            <Code2 className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            <span>Chandigarh, India</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 leading-tight">
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Ashish Kumar
          </span>
        </h1>

        {/* Professional role */}
        <div className="mb-6 h-10 flex items-center justify-center">
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            <span className="text-primary font-bold">Full-Stack Developer</span>
          </p>
        </div>

        {/* Description */}
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed mt-4">
          I build web applications with React, Next.js, and Node.js, connecting interfaces to
          APIs and databases such as MongoDB and PostgreSQL.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <Link
            href="#projects"
            className="group px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            View My Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            href="#contact"
            className="px-8 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-card transition-all duration-300 hover:border-primary/50 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
          >
            Get In Touch
          </Link>
          <a
            href="https://raw.githubusercontent.com/akrathor18/Resume/main/Ashish%20Kumar%20Resume.pdf"
            download="Ashish Resume.pdf"
            className="group px-8 py-3 bg-primary/10 border border-primary/30 text-primary font-semibold rounded-lg hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
            Download Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <a
            href="https://github.com/akrathor18"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-card/80 transition-all duration-300 hover:scale-105 group"
          >
            <Github className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            akrathor18
          </a>
          <a
            href="https://www.linkedin.com/in/ashishkumartech"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-card/80 transition-all duration-300 hover:scale-105 group"
          >
            <Linkedin className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            ashishkumartech
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center">
          <div className="animate-bounce cursor-pointer">
            <ChevronDown className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
