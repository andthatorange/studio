import Link from "next/link";
import { site, nav } from "@/lib/content";
import BorderDrawButton from "@/components/BorderDrawButton";

export default function Footer() {
  return (
    <footer className="studio-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-intro">
            <p className="footer-kicker">
              A little imagination goes a long way.
            </p>
            <h2>
              Let's make something
              <br />
              that feels like you.
            </h2>
            <p>
              Thoughtful websites for the people, passions, and small businesses
              behind them.
            </p>
            <div className="footer-contact-actions">
              <BorderDrawButton href="/enquire">Get in touch</BorderDrawButton>
              <a className="footer-email" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <h3>Explore</h3>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href === "/#work" ? "/work" : item.href}
              >
                {item.label === "Work" ? "All projects" : item.label}
              </Link>
            ))}
            <Link href="/instagram">Studio journal</Link>
            <Link href="/reviews">Client reviews</Link>
          </nav>
          <div className="footer-links">
            <h3>Elsewhere</h3>
            <a href={site.instagram}>
              Instagram <span aria-hidden="true">↗</span>
            </a>
            <a href={site.pinterest}>
              Pinterest <span aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${site.email}`}>
              Email me <span aria-hidden="true">↗</span>
            </a>
            <p className="footer-availability">
              <span aria-hidden="true" />
              {site.bookingStatus}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Made with care & a little curiosity.</p>
          <a href="#page-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
