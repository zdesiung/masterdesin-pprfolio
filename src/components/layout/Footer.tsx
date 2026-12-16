import { SocialIcon } from "@/components/ui/SocialIcon";
import { FOOTER_SOCIAL_LINKS, NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  const footerLinks = NAV_LINKS.filter((item) => item.id !== "home" && item.id !== "about");

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>M DESING</h2>
          <p>{SITE_CONFIG.roleTitle}</p>
          <a href="#about">About Me</a>
        </div>

        <div className="footer-info">
          <h3>More</h3>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-follow">
          <h3>Follow</h3>
          <ul>
            {FOOTER_SOCIAL_LINKS.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                >
                  <SocialIcon name={social.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-copyright">
        <p>
          © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
