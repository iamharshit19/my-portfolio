import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiCheck, FiFileText, FiMail } from 'react-icons/fi';
import { profile } from '../data/portfolio';
import RippleDistortion from './RippleDistortion';

const PROMPT_TEXT = 'whoami';

export default function Hero({ theme }) {
  const heroRef = useRef(null);
  const [prompt, setPrompt] = useState(PROMPT_TEXT);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPrompt(PROMPT_TEXT);
      return;
    }

    setPrompt('');
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setPrompt(PROMPT_TEXT.slice(0, index));
      if (index >= PROMPT_TEXT.length) {
        clearInterval(timer);
      }
    }, 85);

    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[calc(100svh-64px)] w-full flex-col items-center justify-center overflow-hidden px-6 py-20 text-center md:px-10"
    >
      {/* Procedural monochrome WebGL Ripple Distortion background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <RippleDistortion
          theme={theme}
          eventTargetRef={heroRef}
          pointerSize={135}
          strength={0.02}
          frequency={22}
          speed={0.85}
          mode="both"
        />
      </div>

      {/* Soft edge fade seamlessly into --bg in both dark & light themes */}
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto flex max-w-page flex-col items-center">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-muted">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
          <span>Available for work</span>
        </div>

        <p
          aria-label={`Command prompt: ${PROMPT_TEXT}`}
          className="mb-4 inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-muted"
        >
          <span className="text-ink">~ $</span>
          <span className="text-ink">{prompt}</span>
          <span
            aria-hidden="true"
            className="terminal-cursor inline-block h-[1.05em] w-[0.5ch] bg-ink align-middle"
          />
        </p>

        <h1 className="font-display text-[clamp(2.75rem,8vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">
          {profile.name}
          <span className="text-subtle">.</span>
        </h1>

        <p className="mt-4 max-w-prose font-sans text-lg text-muted md:text-xl">
          {profile.role}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <FiFileText size={16} aria-hidden="true" />
            Resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <FaGithub size={16} aria-hidden="true" />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <FaLinkedin size={16} aria-hidden="true" />
            LinkedIn
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn-outline"
            aria-label="Copy email address"
          >
            {copied ? (
              <FiCheck size={16} aria-hidden="true" />
            ) : (
              <FiMail size={16} aria-hidden="true" />
            )}
            <span aria-live="polite">{copied ? 'Copied email' : 'Email'}</span>
          </button>
        </div>

        <p className="mt-10 font-mono text-[11px] tracking-[0.04em] text-subtle">
          move or click anywhere to ripple
        </p>
      </div>
    </section>
  );
}
