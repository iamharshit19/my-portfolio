import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-16 w-full bg-bg transition-colors duration-200 ${
        scrolled ? 'border-b border-border' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-4 px-6 md:px-10">
        <a
          href="#top"
          className="focus-ring rounded font-display text-lg font-bold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          {profile.initials}
          <span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`focus-ring whitespace-nowrap rounded-btn px-2.5 py-2 font-mono text-[13px] font-medium transition-colors duration-150 sm:px-3 ${
                  isActive
                    ? 'text-accent'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <span className="sm:hidden">{link.shortLabel}</span>
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            );
          })}

          <div className="ml-2 pl-2 border-l border-border">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </nav>
      </div>
    </header>
  );
}
