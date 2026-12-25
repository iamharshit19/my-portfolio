import { useState } from 'react';
import { FiCheck, FiCopy, FiMail } from 'react-icons/fi';
import { profile } from '../data/portfolio';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-page px-6 pt-24 pb-10 md:px-10">
        <div className="text-center">
          <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
            Let&apos;s build something.
          </h2>
          <p className="mx-auto mt-3 max-w-md font-sans text-base text-muted">
            Open to full-time roles and interesting collaborations. Drop a line and I&apos;ll get back to you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <FiMail size={16} aria-hidden="true" />
              Email me
            </a>
            <button type="button" onClick={handleCopy} className="btn-outline">
              {copied ? (
                <FiCheck size={16} className="text-success" aria-hidden="true" />
              ) : (
                <FiCopy size={16} aria-hidden="true" />
              )}
              <span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
            </button>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted sm:flex-row">
          <div>© {new Date().getFullYear()} {profile.name}</div>
          <div>Built with React + Tailwind</div>
          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
