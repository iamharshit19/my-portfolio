import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

export default function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`project-card flex h-full flex-col p-6 ${
        project.featured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[11px] font-medium tabular-nums text-subtle">
            {num}
          </span>
          <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-accent">
            {project.type}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.liveLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} — ${link.name} live site`}
              className="focus-ring inline-flex items-center gap-1.5 rounded px-1.5 py-1 font-mono text-[11px] font-medium text-success transition-opacity hover:opacity-80"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" />
              {link.name}
              <FiArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}

          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded text-muted transition-colors hover:text-ink"
            >
              <FaGithub size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-ink">
        {project.title}
      </h3>

      <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
        {project.outcome}
      </p>

      <ul
        aria-label="Technologies used"
        className="mt-auto flex flex-wrap gap-1.5 pt-5"
      >
        {project.techStack.map((tech) => (
          <li
            key={tech}
            className="rounded border border-border bg-surface-alt px-2 py-0.5 font-mono text-[11px] font-medium text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
