import { useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, Eye, FileDown, Mail, Send } from "lucide-react";
import { ADDITIONAL_PROFILE_SLOTS, PROFILE_LINKS, SITE_PROFILE, isSafeHttpOrMailtoUrl } from "../data/portfolio";

interface ContactBlockProps {
  onCopyEmail: () => void;
  onDownloadResume: () => void;
  onPreviewResume: () => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactBlock({
  onCopyEmail,
  onDownloadResume,
  onPreviewResume,
}: ContactBlockProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [opportunityType, setOpportunityType] = useState("internship");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    kind: "idle" | "success" | "info" | "error";
    text: string;
  }>({ kind: "idle", text: "" });

  const buildMailtoHref = () => {
    const typeLabel =
      opportunityType === "internship"
        ? "Internship Opportunity"
        : opportunityType === "job"
        ? "Job Opportunity"
        : opportunityType === "collaboration"
        ? "Collaboration"
        : "Portfolio Inquiry";
    const mailSubject = subject.trim() || `${typeLabel} — ${name.trim() || "Contact"}`;
    const mailBody = [
      message.trim() || "Hi Girish,",
      "",
      `— ${name.trim() || "(Your Name)"}`,
      email.trim() ? `Reply-to: ${email.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your name (at least 2 characters).";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";
    if (subject.trim().length > 160) next.subject = "Subject must be 160 characters or fewer.";
    if (message.trim().length < 10) next.message = "Please enter a message (at least 10 characters).";
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitState({ kind: "error", text: "Please fix the highlighted fields above." });
      return;
    }

    setSubmitting(true);
    setSubmitState({ kind: "idle", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          opportunityType,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setSubmitState({
          kind: "info",
          text: 'Your message passed validation. Because no email relay backend is active here, click "Open in Email App" below to send directly.',
        });
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        if (data.field) setErrors((prev) => ({ ...prev, [data.field]: data.error }));
        setSubmitState({
          kind: "error",
          text: data.error || "Unable to send message right now. Please email directly below.",
        });
        return;
      }

      if (data.delivered) {
        setSubmitState({ kind: "success", text: data.message || "Message sent successfully." });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setSubmitState({
          kind: "info",
          text:
            data.message ||
            'Validated. No server email relay is configured yet—click "Open in Email App" to send directly.',
        });
      }
    } catch {
      setSubmitState({
        kind: "info",
        text: 'Static/offline mode detected. Click "Open in Email App" below to send directly to gpmahajan075@gmail.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-band no-print" aria-label="Contact">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "28px" }}>
          <div>
            <p className="canva-eyebrow">07 / CONTACT</p>
            <h2 className="canva-h1" style={{ fontSize: "clamp(2.4rem, 4.6vw, 3.8rem)", marginBottom: 0 }}>
              LET&apos;S BUILD
              <br />
              <span className="canva-lime">SOMETHING TOGETHER.</span>
            </h2>
          </div>
          <p className="section-lede">
            Open to relocating across India for 2027 internships and entry-level roles. Based in{" "}
            {SITE_PROFILE.location}.
          </p>
        </div>

        <div className="contact-grid">
          <div className="canva-card canva-card--lime" style={{ display: "flex", flexDirection: "column", gap: "20px", padding: "30px" }}>
            <div>
              <div className="field-label">DIRECT EMAIL</div>
              <div className="mono" style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--ink)", wordBreak: "break-word" }}>
                {SITE_PROFILE.email}
              </div>
              <div style={{ fontSize: "0.84rem", color: "var(--ink-muted)", marginTop: "6px" }}>
                Internships · Full-time / trainee roles · Collaboration
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <button type="button" className="btn btn--lime btn--sm" onClick={onCopyEmail}>
                <Copy size={13} aria-hidden="true" />
                <span>Copy email</span>
              </button>
              <button type="button" className="btn btn--outline-lime btn--sm" onClick={onPreviewResume}>
                <Eye size={13} aria-hidden="true" />
                <span>Preview résumé</span>
              </button>
              <button type="button" className="btn btn--outline-dark btn--sm" onClick={onDownloadResume}>
                <FileDown size={13} aria-hidden="true" />
                <span>Download PDF</span>
              </button>
            </div>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
              <div className="field-label" style={{ marginBottom: "10px" }}>VERIFIED PROFILES</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px" }}>
                {PROFILE_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link.id === "devpost" ? "btn btn--outline-lime btn--sm" : "btn btn--outline-dark btn--sm"}
                    style={{ justifyContent: "space-between", padding: "10px 12px" }}
                  >
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1px", minWidth: 0 }}>
                      <span>{link.label}</span>
                      <span className="mono" style={{ fontSize: "0.66rem", color: "var(--ink-muted)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
                        {link.handle}
                      </span>
                    </span>
                    <ArrowUpRight size={13} aria-hidden="true" style={{ flexShrink: 0 }} />
                  </a>
                ))}
                {ADDITIONAL_PROFILE_SLOTS.map((slot) =>
                  isSafeHttpOrMailtoUrl(slot.url) ? (
                    <a
                      key={slot.id}
                      href={slot.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-dark btn--sm"
                      style={{ justifyContent: "space-between", padding: "10px 12px" }}
                    >
                      <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1px", minWidth: 0 }}>
                        <span>{slot.label}</span>
                        <span className="mono" style={{ fontSize: "0.66rem", color: "var(--ink-muted)", fontWeight: 500 }}>
                          {slot.handle}
                        </span>
                      </span>
                      <ArrowUpRight size={13} aria-hidden="true" style={{ flexShrink: 0 }} />
                    </a>
                  ) : (
                    <div
                      key={slot.id}
                      className="btn btn--outline-dark btn--sm"
                      style={{ justifyContent: "space-between", padding: "10px 12px", opacity: 0.72, cursor: "default" }}
                      title="Update handle/URL in src/data/portfolio.ts"
                    >
                      <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1px", minWidth: 0 }}>
                        <span>{slot.label}</span>
                        <span className="mono" style={{ fontSize: "0.66rem", color: "var(--ink-muted)", fontWeight: 500 }}>
                          {slot.handle}
                        </span>
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <form className="canva-card contact-form" style={{ display: "flex", flexDirection: "column", padding: "30px" }} onSubmit={handleSubmit} noValidate>
            <div className="field-label" style={{ marginBottom: "2px" }}>SEND A MESSAGE</div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-name">Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Your name"
                  autoComplete="name"
                />
                {errors.name && <span id="contact-name-error" className="form-error" role="alert">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                {errors.email && <span id="contact-email-error" className="form-error" role="alert">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-type">Opportunity Type</label>
                <select id="contact-type" value={opportunityType} onChange={(e) => setOpportunityType(e.target.value)}>
                  <option value="internship">Internship Opportunity</option>
                  <option value="job">Job Opportunity</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Optional subject"
                />
                {errors.subject && <span className="form-error" role="alert">{errors.subject}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                placeholder="Share role details, timeline, or collaboration idea..."
              />
              {errors.message && <span id="contact-message-error" className="form-error" role="alert">{errors.message}</span>}
            </div>

            {submitState.kind !== "idle" && (
              <div className={`form-status form-status--${submitState.kind}`} role={submitState.kind === "error" ? "alert" : "status"} aria-live="polite">
                {submitState.text}
              </div>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
              <button type="submit" className="btn btn--lime" disabled={submitting}>
                <Send size={14} aria-hidden="true" />
                <span>{submitting ? "Sending..." : "Validate & send"}</span>
              </button>

              <a href={buildMailtoHref()} className="btn btn--outline-lime">
                <Mail size={14} aria-hidden="true" />
                <span>Open in Email App</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
