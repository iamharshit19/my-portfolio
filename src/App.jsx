import { useEffect, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import AboutAndStack from './components/AboutAndStack';
import ExperienceTimeline from './components/ExperienceTimeline';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import SectionHeader from './components/SectionHeader';
import { experience, profile, projects } from './data/portfolio';
import { useReveal } from './hooks/useReveal';

function RevealSection({ id, number, title, children }) {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-border py-20 md:py-28 reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-page px-6 md:px-10">
        <SectionHeader number={number} title={title} id={id} />
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-accent-fg"
      >
        Skip to projects
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero theme={theme} />

        <RevealSection id="projects" number="01" title="Selected Work">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded font-mono text-[13px] font-medium text-accent transition-colors hover:text-accent-hover"
            >
              View all on GitHub
              <FiArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </RevealSection>

        <RevealSection id="experience" number="02" title="Experience">
          <ExperienceTimeline entries={experience} />
        </RevealSection>

        <RevealSection id="about" number="03" title="About & Stack">
          <AboutAndStack />
        </RevealSection>
      </main>

      <Footer />
    </div>
  );
}
