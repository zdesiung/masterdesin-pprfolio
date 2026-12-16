import Image from "next/image";
import { ArrowDown, ArrowRightCircle } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { HERO_SOCIAL_LINKS, SITE_CONFIG } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-video-bg" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/port-img4.jpg"
        >
          <source src={SITE_CONFIG.heroVideo} type="video/mp4" />
        </video>
        <div className="hero-video-overlay" />
      </div>

      <div className="hero-inner">
        <div className="media-icons">
          {HERO_SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.ariaLabel}
            >
              <SocialIcon name={social.icon} size={18} />
            </a>
          ))}
        </div>

        <div className="hero-info">
          <h1>
            MASTER <span>DESING</span>
          </h1>
          <h2>{SITE_CONFIG.roleTitle}</h2>
          <p>
            I create stunning websites for your business, highly experienced in
            web design and development.
          </p>
          <a
            href={SITE_CONFIG.whatsappUrl}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact Me <ArrowRightCircle size={18} />
          </a>
        </div>

        <div className="hero-img-wrap">
          <Image
            src={SITE_CONFIG.heroImage}
            alt="Master Desing - Front-end Developer"
            width={420}
            height={420}
            priority
          />
        </div>
      </div>

      <a href="#about" className="scroll-down">
        Scroll Down <ArrowDown size={18} className="scroll-down-icon" />
      </a>
    </section>
  );
}
