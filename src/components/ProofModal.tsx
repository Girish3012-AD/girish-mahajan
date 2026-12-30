import { useEffect, useRef } from "react";
import { ArrowUpRight, FileText, X } from "lucide-react";
import { isSafeHttpOrMailtoUrl } from "../data/portfolio";

export interface ProofItem {
  title: string;
  kicker?: string;
  issuer?: string;
  date?: string;
  credentialId?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  proofImage?: string;
  proofPdf?: string;
  note?: string;
}

interface ProofModalProps {
  item: ProofItem | null;
  onClose: () => void;
}

export function ProofModal({ item, onClose }: ProofModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const hasVerifyUrl = isSafeHttpOrMailtoUrl(item.verifyUrl);
  const safePdfPath =
    item.proofPdf && (item.proofPdf.startsWith("/") || item.proofPdf.startsWith("./"))
      ? item.proofPdf
      : undefined;

  return (
    <div
      className="cmdk-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} proof preview`}
      onClick={onClose}
      style={{ paddingTop: "4vh", alignItems: "center" }}
    >
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: item.proofImage ? "min(880px, 94vw)" : "min(540px, 92vw)",
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div className="modal-header">
          <div style={{ minWidth: 0 }}>
            <div className="field-label" style={{ marginBottom: "2px" }}>
              {item.kicker || "Verified Proof"}
            </div>
            <h3 className="canva-card-title" style={{ fontSize: "1.18rem", lineHeight: 1.25 }}>
              {item.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn--sm btn--icon"
            aria-label="Close proof preview"
            onClick={onClose}
            style={{ flexShrink: 0 }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {item.proofImage && (
          <div
            style={{
              background: "var(--bg-elevated, var(--bg))",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              overflow: "hidden",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              maxHeight: "58vh",
            }}
          >
            <img
              src={item.proofImage}
              alt={`${item.title} proof document`}
              style={{
                maxWidth: "100%",
                maxHeight: "58vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
        )}

        <dl
          className="meta-dl"
          style={{
            marginTop: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "10px 16px",
          }}
        >
          {item.issuer && (
            <div>
              <dt>Issuer</dt>
              <dd>{item.issuer}</dd>
            </div>
          )}
          {item.date && (
            <div>
              <dt>Date</dt>
              <dd>{item.date}</dd>
            </div>
          )}
          {item.credentialId && (
            <div>
              <dt>Certificate ID</dt>
              <dd className="mono" style={{ fontSize: "0.78rem" }}>{item.credentialId}</dd>
            </div>
          )}
        </dl>

        {item.note && (
          <p className="field-text" style={{ margin: 0, fontSize: "0.86rem", lineHeight: 1.55 }}>
            {item.note}
          </p>
        )}

        {(safePdfPath || hasVerifyUrl) && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "2px" }}>
            {safePdfPath && (
              <a
                href={safePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--lime btn--sm"
              >
                <FileText size={14} aria-hidden="true" />
                <span>Open Original PDF</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            {hasVerifyUrl && (
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-lime btn--sm"
              >
                <span>{item.verifyLabel || "Verify Online"}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
