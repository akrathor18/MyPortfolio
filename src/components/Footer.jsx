import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import Link from 'next/link';
import BackToTop from './BackToTop';

const profiles = [
  ['GitHub', 'https://github.com/akrathor18', FaGithub],
  ['LinkedIn', 'https://linkedin.com/in/ashishkumartech', FaLinkedin],
  ['X', 'https://x.com/iam_ashish_dev', FaXTwitter],
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] text-caption">
      <div className="site-container py-8">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center rounded-control text-base font-semibold">Ashish Kumar</Link>
            <p className="text-secondary-foreground">Full-Stack Developer</p>
          </div>
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="https://mail.google.com/mail/?view=cm&to=ashishk.codes@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 max-w-full items-center rounded-control px-2 underline underline-offset-4 hover:bg-secondary-hover"
            >
              ashishk.codes@gmail.com
            </a>
            <ul className="flex gap-1" aria-label="Social profiles">
              {profiles.map(([label, href, Icon]) => (
                <li key={label}>
                  <a href={href} aria-label={label} className="shell-icon-action">
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-4">
          <p className="text-muted-foreground">© {new Date().getFullYear()} Ashish Kumar. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-2">
            {['About', 'Projects', 'Contact'].map(label => (
              <a key={label} href={`/#${label.toLowerCase()}`} className="inline-flex min-h-11 items-center rounded-control px-2 hover:bg-secondary-hover hover:underline">
                {label}
              </a>
            ))}
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
