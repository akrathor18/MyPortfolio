"use client";

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function ImagesPreview({ screenshots }) {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const selected = screenshots[index];

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function show(event, position) {
    trigger.current = event.currentTarget;
    setIndex(position);
    setOpen(true);
    dialog.current.showModal();
  }

  function step(delta) {
    setIndex(current => (current + delta + screenshots.length) % screenshots.length);
  }

  return <section className="cs-section" aria-labelledby="gallery-title">
    <h2 id="gallery-title">Project gallery</h2>
    <div className="cs-gallery">
      {screenshots.map((shot, position) => <button type="button" key={shot.id} aria-haspopup="dialog"
        aria-label={`Enlarge ${shot.title}`} onClick={event => show(event, position)}>
        <Image src={shot.image} width={shot.width} height={shot.height} alt="" unoptimized loading="lazy" />
        <span>{shot.title}<Maximize2 size={16} aria-hidden="true" /></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="cs-dialog" aria-labelledby="image-title" aria-describedby="image-caption"
      onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="cs-dialog-body">
        <div className="cs-dialog-tools">
          <span aria-live="polite">{index + 1} / {screenshots.length} · {selected.title}</span>
          <button aria-label="Previous image" onClick={() => step(-1)}><ChevronLeft /></button>
          <button aria-label="Next image" onClick={() => step(1)}><ChevronRight /></button>
          <button aria-label="Close gallery" autoFocus onClick={() => dialog.current.close()}><X /></button>
        </div>
        {open && <Image src={selected.image} width={selected.width} height={selected.height} alt={selected.title} unoptimized />}
        <h3 id="image-title">{selected.title}</h3><p id="image-caption">{selected.description}</p>
      </div>
    </dialog>
  </section>;
}
