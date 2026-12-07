'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import ThemeSelect from './ThemeSelect';

const sections = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export default function Navigation() {
  const pathname = usePathname();
  const row = useRef(null);
  const trigger = useRef(null);
  const panel = useRef(null);
  const desktop = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    const targets = pathname === '/'
      ? sections.map(([id]) => document.getElementById(id)).filter(Boolean)
      : [];
    let frame = 0;
    let headerHeight = 0;
    const update = () => {
      const edge = headerHeight + 16;
      const current = targets.find(target => {
        const bounds = target.getBoundingClientRect();
        return bounds.top <= edge && bounds.bottom > edge;
      });
      setActive(current?.id ?? '');
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const measure = () => {
      headerHeight = row.current.offsetHeight + 1;
      root.style.setProperty('--site-header-height', `${headerHeight}px`);
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row.current);
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    const wide = window.matchMedia('(min-width: 1200px)');
    const resizeMenu = () => {
      const focused = document.activeElement;
      if (wide.matches && (focused === trigger.current || panel.current.contains(focused))) {
        const equivalent = Array.from(desktop.current.querySelectorAll('a'))
          .find(link => link.href === focused.href);
        (equivalent ?? desktop.current.querySelector('a')).focus();
      }
      if (!wide.matches && desktop.current.contains(focused)) trigger.current.focus();
      setOpen(false);
    };
    wide.addEventListener('change', resizeMenu);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--site-header-height');
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('hashchange', schedule);
      wide.removeEventListener('change', resizeMenu);
    };
  }, [pathname]);

  function closeWithEscape(event) {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      trigger.current.focus();
    }
  }

  const sectionLinks = mobile => sections.map(([id, label]) => (
    <a
      key={id}
      href={`/#${id}`}
      aria-current={pathname === '/' && active === id ? 'location' : undefined}
      onClick={mobile ? () => setOpen(false) : undefined}
      className="site-section-link inline-flex min-h-11 items-center rounded-control px-2.5 text-label text-secondary-foreground hover:bg-secondary-hover hover:text-foreground"
    >
      {label}
    </a>
  ));

  return (
    <header
      className="site-header sticky top-0 z-50 border-b border-border bg-background"
      onKeyDown={closeWithEscape}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <nav aria-label="Primary navigation" className="site-container">
        <div ref={row} className="flex min-h-14 flex-wrap items-center gap-x-2 gap-y-1 py-1.5 md:min-h-16 min-[1200px]:min-h-[72px] min-[1200px]:gap-x-6">
          <Link href="/" aria-label="Ashish Kumar home" className="inline-flex min-h-11 items-center rounded-control px-1 text-2xl font-extrabold tracking-tight">AK<span className="creative-accent">.</span></Link>
          <div ref={desktop} className="hidden grow items-center justify-end gap-2 min-[1200px]:flex">
            <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-3">
              {sectionLinks(false)}
            </div>
            <div className="site-resume ml-4">
          <a
            href="https://raw.githubusercontent.com/akrathor18/Resume/main/Ashish%20Kumar%20Resume.pdf"
            download="Ashish Resume.pdf"
            className="text-sm font-semibold px-4 py-2 bg-primary/10 border border-primary/30 text-primary rounded-lg hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 flex items-center gap-2 group"
          >
            <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
            Resume
          </a>
            </div>
          </div>
          <div className="ml-auto min-[1200px]:ml-0">
            <ThemeSelect />
          </div>
          <button
            ref={trigger}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(previous => !previous)}
            className="site-menu-trigger inline-flex min-h-11 items-center gap-1.5 rounded-control border border-control-border px-2 text-label hover:bg-secondary-hover min-[1200px]:hidden"
          >
            {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            Menu
          </button>
        </div>
        <div
          ref={panel}
          id="mobile-navigation"
          className={`site-mobile-panel ${open ? 'block' : 'hidden'} overflow-y-auto border-t border-border py-2 min-[1200px]:hidden`}
        >
          <div className="grid gap-1">
            {sectionLinks(true)}
            <div className="site-resume px-2 pb-2">
            <a
              href="https://raw.githubusercontent.com/akrathor18/Resume/main/Ashish%20Kumar%20Resume.pdf"
              download="Ashish Resume.pdf"
              className="block text-sm font-semibold px-4 py-2 bg-primary/10 border border-primary/30 text-primary rounded-lg hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 text-center flex items-center justify-center gap-2 group mt-4"
            >
              <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
              Download Resume
            </a>
            </div>
          </div>
        </div>
        <noscript>
          <style>{`@media (width < 1200px) {
            .site-header { position: relative; }
            .site-menu-trigger { display: none; }
            .site-mobile-panel { display: block; }
          }`}</style>
        </noscript>
      </nav>
    </header>
  );
}
