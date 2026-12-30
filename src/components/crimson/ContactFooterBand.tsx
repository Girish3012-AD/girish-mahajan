import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Check, Copy, FileText, Mail, Printer, Send } from "lucide-react";
import { MASTER_PROFILE } from "../../data/masterPortfolio";

interface GuestbookEntry {
  id: string;
  name: string;
  org: string;
  message: string;
  date: string;
}

const GUESTBOOK_STORAGE_KEY = "gm-crimson-guestbook-v1";

function readGuestbook(): GuestbookEntry[] {
  try {
    const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
  } catch {
    return [];
  }
}

function formatShirpurClock(): string {
  try {
    const time = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
    return `SHIRPUR, ${time} IST`;
  } catch {
    return "SHIRPUR, IST";
  }
}

export function ContactFooterBand() {
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState(formatShirpurClock);
  const [entries, setEntries] = useState<GuestbookEntry[]>(readGuestbook);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [message, setMessage] = useState("");
  const [formNotice, setFormNotice] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatShirpurClock()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    };
    navigator.clipboard
      ?.writeText(MASTER_PROFILE.primaryEmail)
      .then(done)
      .catch(() => {
        try {
          const el = document.createElement("textarea");
          el.value = MASTER_PROFILE.primaryEmail;
          el.style.position = "fixed";
          el.style.opacity = "0";
          document.body.appendChild(el);
          el.select();
          document.execCommand("copy");
          document.body.removeChild(el);
          done();
        } catch {
          // Ignore clipboard restriction
        }
      });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanOrg = org.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanOrg) {
      setFormNotice("Please enter both your name and company or college.");
      return;
    }

    const entry: GuestbookEntry = {
      id: `${Date.now()}`,
      name: cleanName,
      org: cleanOrg,
      message: cleanMsg,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const next = [entry, ...entries].slice(0, 20);
    setEntries(next);
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage may be restricted
    }
    setName("");
    setOrg("");
    setMessage("");
    setFormNotice(`Thanks for saying hi, ${cleanName}! Saved locally in this browser.`);
  };

  return (
    <>
      <section
        id="contact"
        className="relative z-10 py-20 sm:py-28 scroll-mt-16"
        aria-label="Contact"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14"
          >
            {/* Left Direct Contact Column */}
            <div className="lg:col-span-6">
              <p
                className="font-mono text-xs uppercase tracking-[0.24em]"
                style={{ color: "var(--accent-text)" }}
              >
                06 / CONTACT
              </p>
              <h2
                className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase leading-[0.94] tracking-[0.03em] text-balance"
                style={{ color: "var(--ink)" }}
              >
                LET&apos;S BUILD SOMETHING SMART<span style={{ color: "var(--accent)" }}>.</span>
              </h2>
              <p
                className="mt-5 max-w-[46ch] text-base leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {MASTER_PROFILE.about.careerObjective}
              </p>

              <p
                className="mt-4 font-mono text-sm"
                style={{ color: "var(--ink-muted)" }}
              >
                {MASTER_PROFILE.primaryEmail}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${MASTER_PROFILE.primaryEmail}`}
                  className="theme-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>Send an email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all cursor-pointer whitespace-nowrap"
                  style={{
                    border: "1px solid var(--border-strong)",
                    backgroundColor: "var(--glass-bg)",
                    color: "var(--ink)",
                  }}
                >
                  {copied ? (
                    <>
                      <Check size={15} style={{ color: "var(--accent-text)" }} aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      <span>Copy my email</span>
                    </>
                  )}
                </button>

                <a
                  href={MASTER_PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all whitespace-nowrap"
                  style={{
                    border: "1px solid var(--border-hairline)",
                    backgroundColor: "var(--glass-bg)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>Open Résumé PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all cursor-pointer whitespace-nowrap"
                  style={{
                    border: "1px solid var(--border-hairline)",
                    backgroundColor: "var(--glass-bg)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <Printer size={15} aria-hidden="true" />
                  <span>Print / Save 1-Page Summary</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Guestbook Form */}
            <div className="lg:col-span-6">
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <h3
                  className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em]"
                  style={{ color: "var(--ink)" }}
                >
                  Visiting? Say hi
                </h3>
                <p className="mt-1.5 text-sm" style={{ color: "var(--ink-muted)" }}>
                  Leave a quick note in this browser guestbook.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gb-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        Name *
                      </label>
                      <input
                        id="gb-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        maxLength={80}
                        className="w-full min-h-[42px] rounded-lg px-3.5 text-sm focus:outline-none"
                        style={{
                          border: "1px solid var(--border-hairline)",
                          backgroundColor: "var(--bg-input)",
                          color: "var(--ink)",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gb-org"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        Company / College *
                      </label>
                      <input
                        id="gb-org"
                        type="text"
                        required
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        placeholder="Where you're visiting from"
                        maxLength={100}
                        className="w-full min-h-[42px] rounded-lg px-3.5 text-sm focus:outline-none"
                        style={{
                          border: "1px solid var(--border-hairline)",
                          backgroundColor: "var(--bg-input)",
                          color: "var(--ink)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="gb-msg"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em]"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      Message (optional)
                    </label>
                    <textarea
                      id="gb-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Quick hello, feedback, or role details..."
                      maxLength={400}
                      className="w-full rounded-lg px-3.5 py-2.5 text-sm focus:outline-none"
                      style={{
                        border: "1px solid var(--border-hairline)",
                        backgroundColor: "var(--bg-input)",
                        color: "var(--ink)",
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="theme-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      <Send size={14} aria-hidden="true" />
                      <span>Say hi</span>
                    </button>

                    {formNotice && (
                      <p role="status" className="text-xs" style={{ color: "var(--ink-secondary)" }}>
                        {formNotice}
                      </p>
                    )}
                  </div>
                </form>

                {entries.length > 0 && (
                  <div
                    className="mt-6 space-y-3 pt-5 max-h-52 overflow-y-auto pr-1"
                    style={{ borderTop: "1px solid var(--border-hairline)" }}
                  >
                    {entries.map((entry, idx) => (
                      <div
                        key={entry.id}
                        className="pb-3 last:pb-0"
                        style={{
                          borderTop: idx > 0 ? "1px solid var(--border-subtle)" : "none",
                          paddingTop: idx > 0 ? 12 : 0,
                        }}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                            {entry.name}
                            <span
                              className="ml-2 font-mono text-[11px] font-normal"
                              style={{ color: "var(--ink-muted)" }}
                            >
                              {entry.org}
                            </span>
                          </span>
                          <span
                            className="font-mono text-[10px] tabular-nums"
                            style={{ color: "var(--ink-dim)" }}
                          >
                            {entry.date}
                          </span>
                        </div>
                        {entry.message && (
                          <p
                            className="mt-1 text-xs leading-relaxed"
                            style={{ color: "var(--ink-secondary)" }}
                          >
                            {entry.message}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="relative z-10 pt-10 pb-8 backdrop-blur-md"
        style={{
          borderTop: "1px solid var(--border-hairline)",
          backgroundColor: "var(--bg-footer)",
        }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p
            className="text-center font-mono text-[11px] uppercase tracking-[0.28em]"
            style={{ color: "var(--ink-muted)" }}
          >
            BUILT WITH REAL DATA &amp; CLEAN CODE
          </p>
        </div>

        {/* Oversized Repeating Name Banner */}
        <div className="marquee-wrapper my-6 overflow-hidden select-none" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="stroke-display-strong inline-flex items-center whitespace-nowrap font-display text-[clamp(3.2rem,9vw,7rem)] font-extrabold uppercase leading-none tracking-[0.06em]"
              >
                <span>GIRISH MAHAJAN</span>
                <span className="mx-8 text-[0.45em]" style={{ color: "var(--accent)" }}>
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>

        <div
          className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 pt-6 sm:flex-row sm:px-8"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <p
            className="font-mono text-[11px] uppercase tracking-[0.2em]"
            style={{ color: "var(--ink-dim)" }}
          >
            © {MASTER_PROFILE.copyrightYear} {MASTER_PROFILE.name}
          </p>
          <p
            className="font-mono text-[11px] uppercase tracking-[0.18em] tabular-nums"
            style={{ color: "var(--ink-secondary)" }}
          >
            {clock}
          </p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors"
            style={{ color: "var(--ink-muted)" }}
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
