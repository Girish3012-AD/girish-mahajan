import { ArrowUpRight } from "lucide-react";
import { GITHUB_STATS, PROFILE_LINKS, SITE_PROFILE, getLastUpdatedLabel } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-wordmark">
              GM<span className="accent-dot">.</span>
            </div>
            <div className="footer-meta">
              <span>{SITE_PROFILE.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>Currently building: {GITHUB_STATS.currentlyBuilding}</span>
              <span aria-hidden="true">·</span>
              <span>{getLastUpdatedLabel()}</span>
            </div>
          </div>

          <div className="footer-links">
            {PROFILE_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
