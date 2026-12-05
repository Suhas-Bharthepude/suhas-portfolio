type SectionHeaderProps = {
  /** Zero-padded section index, e.g. "01". */
  index: string;
  /** Uppercase mono label, e.g. "EXPERIENCE". */
  label: string;
  /** The section heading text rendered as the h2. */
  heading: string;
};

/**
 * Signature section header: a bracketed mono label with an accent index,
 * the section h2 beneath it, and a full-width hairline rule. Reused across
 * every section so the header pattern stays consistent.
 */
export function SectionHeader({ index, label, heading }: SectionHeaderProps) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        {"[ "}
        <span className="text-accent-strong">{index}</span>
        {" ] "}
        {label}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {heading}
      </h2>
      <div className="mt-4 border-t border-border" />
    </div>
  );
}
