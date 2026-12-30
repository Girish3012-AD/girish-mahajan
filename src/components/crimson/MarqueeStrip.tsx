interface MarqueeStripProps {
  items: readonly string[];
  reverse?: boolean;
  tone?: "default" | "crimson";
}

export function MarqueeStrip({ items, reverse = false, tone = "default" }: MarqueeStripProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="marquee-wrapper relative z-10 overflow-hidden border-y py-4 backdrop-blur-sm select-none"
      style={{
        borderColor: tone === "crimson" ? "var(--accent-border)" : "var(--border-hairline)",
        backgroundColor: tone === "crimson" ? "var(--marquee-alt-bg)" : "var(--glass-bg)",
      }}
      aria-hidden="true"
    >
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center whitespace-nowrap font-display text-lg sm:text-xl font-bold uppercase tracking-[0.22em]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <span>{item}</span>
            <span className="mx-6 text-sm" style={{ color: "var(--accent)" }}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
