'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const slot = useRef(null);
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const footer = slot.current.closest('footer');
    const wide = window.matchMedia('(min-width: 1440px)');
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setFloating(wide.matches && window.scrollY >= window.innerHeight &&
          footer.getBoundingClientRect().top > window.innerHeight &&
          !document.querySelector('[aria-modal="true"], dialog[open]'));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <span ref={slot} className="inline-flex min-h-11">
      <a href="#top" className={`shell-icon-action gap-2 border border-control-border px-3 ${floating ? 'site-top-floating' : ''}`}>
        <ArrowUp size={16} aria-hidden="true" />
        <span className={floating ? 'sr-only' : undefined}>Back to top</span>
      </a>
    </span>
  );
}
