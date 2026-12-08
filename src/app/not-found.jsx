import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="not-found-page">
      <div className="not-found-content">
        <p className="not-found-label">ERROR / 404</p>
        <h1 className="not-found-code">404</h1>
        <p className="not-found-title">Page not found<span>.</span></p>
        <p className="not-found-copy">
          This address doesn&apos;t point to a page in the portfolio. Head back to the projects or start from the homepage.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="contact-primary"><ArrowLeft aria-hidden="true" /> Back to home</Link>
          <Link href="/#projects" className="contact-secondary">Explore projects <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  );
}
