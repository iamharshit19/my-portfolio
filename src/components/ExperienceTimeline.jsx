export default function ExperienceTimeline({ entries }) {
  return (
    <div className="space-y-10">
      {entries.map((entry) => (
        <article
          key={entry.id}
          className="grid grid-cols-1 gap-3 md:grid-cols-[200px_1fr] md:gap-8"
        >
          <div className="hidden pt-1 md:block">
            <p className="font-mono text-[13px] font-medium tabular-nums text-accent">
              {entry.duration}
            </p>
            <p className="mt-1 font-mono text-xs text-muted">{entry.location}</p>
          </div>

          <div className="relative md:border-l md:border-border md:pl-8">
            <span
              aria-hidden="true"
              className="hidden md:block absolute -left-[4px] top-2.5 h-[7px] w-[7px] rounded-full bg-accent"
            />

            <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-ink">
              {entry.role}{' '}
              <span className="font-medium text-muted">@ {entry.company}</span>
            </h3>

            <p className="mt-1 font-mono text-xs tabular-nums text-muted md:hidden">
              <span className="text-accent">{entry.duration}</span> · {entry.location}
            </p>

            <ul className="mt-4 space-y-2.5 max-w-prose">
              {entry.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 font-sans text-[15px] leading-relaxed text-muted"
                >
                  <span aria-hidden="true" className="mt-1 shrink-0 text-xs text-accent">
                    ▸
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
