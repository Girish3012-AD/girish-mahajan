import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, X } from "lucide-react";
import type { UnifiedProofItem } from "../../data/masterPortfolio";

interface CrimsonProofModalProps {
  item: UnifiedProofItem | null;
  onClose: () => void;
}

export function CrimsonProofModal({ item, onClose }: CrimsonProofModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} proof preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm no-print"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-hairline)",
              color: "var(--ink)",
            }}
          >
            <div
              className="flex items-start justify-between gap-4 pb-4"
              style={{ borderBottom: "1px solid var(--border-subtle)" }}
            >
              <div className="min-w-0">
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: "var(--accent-text)" }}
                >
                  {item.kicker}
                </p>
                <h3
                  className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.03em]"
                  style={{ color: "var(--ink)" }}
                >
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs" style={{ color: "var(--ink-muted)" }}>
                  {item.issuer}
                  {item.date ? ` · ${item.date}` : ""}
                  {item.credentialId ? ` · ID: ${item.credentialId}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close proof preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg cursor-pointer"
                style={{
                  border: "1px solid var(--border-hairline)",
                  backgroundColor: "var(--glass-bg)",
                  color: "var(--ink-secondary)",
                }}
              >
                <X size={18} />
              </button>
            </div>

            {item.proofImage && (
              <div
                className="mt-5 overflow-hidden rounded-xl"
                style={{
                  border: "1px solid var(--border-hairline)",
                  backgroundColor: "var(--bg-base)",
                }}
              >
                <img
                  src={item.proofImage}
                  alt={`${item.title} proof document`}
                  className="w-full h-auto block"
                />
              </div>
            )}

            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: "var(--ink-secondary)" }}
            >
              {item.note}
            </p>

            <div
              className="mt-5 flex flex-wrap items-center gap-3 pt-4"
              style={{ borderTop: "1px solid var(--border-subtle)" }}
            >
              {item.proofPdf && (
                <a
                  href={item.proofPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-btn-primary inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Open Original PDF</span>
                </a>
              )}
              {item.verifyUrl && (
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em]"
                  style={{
                    border: "1px solid var(--border-strong)",
                    color: "var(--ink)",
                  }}
                >
                  <span>{item.verifyLabel ?? "Verify Credential"}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
