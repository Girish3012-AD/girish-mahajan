import { RESUME_DOWNLOAD_NAME, RESUME_PDF_URL } from "../data/portfolio";

const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46]; // "%PDF"

function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.length < 100) return false;
  return PDF_MAGIC.every((b, i) => bytes[i] === b);
}

export async function fetchVerifiedResumeBlob(): Promise<Blob> {
  // Try the static Vite/GitHub Pages asset first, then the Express /api/resume route if present
  const candidates = [
    new URL(RESUME_PDF_URL, window.location.href).toString(),
    `${window.location.origin}/api/resume`,
  ];

  let lastError: Error | null = null;
  for (const url of candidates) {
    try {
      const res = await fetch(url, { credentials: "same-origin", cache: "no-store" });
      if (!res.ok) {
        lastError = new Error(`HTTP ${res.status} fetching resume`);
        continue;
      }
      const buffer = await res.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      if (!isValidPdfBytes(bytes)) {
        lastError = new Error("Response was not a valid PDF document");
        continue;
      }
      return new Blob([buffer], { type: "application/pdf" });
    } catch (err) {
      lastError = err instanceof Error ? err : new Error("Failed to fetch resume PDF");
    }
  }

  throw lastError ?? new Error("Unable to load resume PDF");
}

export async function downloadSummaryPdf(): Promise<void> {
  const blob = await fetchVerifiedResumeBlob();
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = RESUME_DOWNLOAD_NAME;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
}
