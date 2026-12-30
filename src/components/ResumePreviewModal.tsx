import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileDown, X } from "lucide-react";
import { RESUME_PDF_URL } from "../data/portfolio";
import { fetchVerifiedResumeBlob } from "../utils/generateSummaryPdf";

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export function ResumePreviewModal({ open, onClose, onDownloadPdf }: ResumePreviewModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    let createdUrl: string | null = null;
    setLoadError(null);
    setBlobUrl(null);

    fetchVerifiedResumeBlob()
      .then((blob) => {
        if (!active) return;
        createdUrl = URL.createObjectURL(blob);
        setBlobUrl(createdUrl);
      })
      .catch(() => {
        if (!active) return;
        setLoadError("Inline preview could not load in this browser context. Use Download PDF or Open PDF.");
      });

    return () => {
      active = false;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [open]);

  if (!open) return null;

  const viewUrl = blobUrl ? `${blobUrl}#view=FitH` : `${RESUME_PDF_URL}#view=FitH`;

  return (
    <div
      className="cmdk-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      onClick={onClose}
    >
      <div className="resume-modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-toolbar">
          <div>
            <div className="field-label" style={{ margin: 0 }}>Uploaded Résumé Preview</div>
            <div className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
              Girish_Mahajan_Data_Analyst_Resume.pdf
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <button type="button" className="btn btn--sm btn--dark" onClick={onDownloadPdf}>
              <FileDown size={14} aria-hidden="true" />
              <span>Download PDF</span>
            </button>
            <a
              href={blobUrl ?? RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--sm btn--outline-dark"
            >
              <span>Open PDF</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              className="btn btn--sm btn--icon"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="resume-pdf-container">
          {loadError ? (
            <div style={{ padding: "36px 24px", textAlign: "center", color: "var(--ink-muted)", fontSize: "0.9rem" }}>
              {loadError}
            </div>
          ) : !blobUrl ? (
            <div style={{ padding: "36px 24px", textAlign: "center", color: "var(--ink-muted)", fontSize: "0.86rem" }}>
              Loading PDF preview...
            </div>
          ) : (
            <object
              data={viewUrl}
              type="application/pdf"
              className="resume-pdf-frame"
              aria-label="Girish Prakash Mahajan Resume PDF"
            >
              <iframe
                src={viewUrl}
                title="Girish Prakash Mahajan Resume PDF"
                className="resume-pdf-frame"
              />
            </object>
          )}
        </div>
      </div>
    </div>
  );
}
