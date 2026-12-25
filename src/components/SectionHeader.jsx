export default function SectionHeader({ number, title, id }) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-b border-border pb-4">
      <span className="font-mono text-xs font-medium tabular-nums text-accent">
        {number}
      </span>
      <h2
        id={`${id}-heading`}
        className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl"
      >
        {title}
      </h2>
    </div>
  );
}
