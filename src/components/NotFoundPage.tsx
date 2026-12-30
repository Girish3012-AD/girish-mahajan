import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <section className="section-band" style={{ minHeight: "62vh", display: "flex", alignItems: "center" }}>
      <div className="container">
        <p className="eyebrow-row">
          <span className="eyebrow-square" aria-hidden="true" />
          <span>404 · Page Not Found</span>
        </p>
        <h1 className="hero-name" style={{ fontSize: "clamp(2.5rem, 6vw, 4.4rem)", marginBottom: "16px" }}>
          Nothing here<span className="accent-dot">.</span>
        </h1>
        <p className="section-lede" style={{ marginBottom: "28px" }}>
          That route does not exist in this portfolio. Head back to the overview to inspect the
          flagship case studies, skills matrix, or interactive demos.
        </p>
        <Link to="/" className="btn btn--dark">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Return home</span>
        </Link>
      </div>
    </section>
  );
}
