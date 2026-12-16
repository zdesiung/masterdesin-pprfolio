import { Download } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_METRICS, SITE_CONFIG } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <SectionHeading title="About Me" />

        <div className="about-grid">
          <div className="about-media">
            <video autoPlay muted loop playsInline preload="metadata">
              <source src={SITE_CONFIG.aboutVideo} type="video/mp4" />
            </video>
          </div>

          <div className="about-info">
            <div className="description">
              <h3>{SITE_CONFIG.subBrandName}</h3>
              <h4>
                A Lead <span>Front-End Developer</span> based in{" "}
                <span>LIMA</span>
              </h4>
              <p>
                I design and develop services for customers specializing in
                creating stylish, modern websites, web services, and online
                stores. My passion is to design digital user experiences through
                meaningful interactions. Check out my Portfolio.
              </p>
            </div>

            <ul className="professional-list">
              {ABOUT_METRICS.map((metric) => (
                <li key={metric.label} className="list-item">
                  <h3>{metric.value}</h3>
                  <span>{metric.label}</span>
                </li>
              ))}
            </ul>

            <a
              href={SITE_CONFIG.whatsappUrl}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV <Download size={18} />
            </a>
          </div>
        </div>

        <div className="about-youtube-wrap">
          <iframe
            src={`https://www.youtube.com/embed/${SITE_CONFIG.youtubeEmbedId}`}
            title="Master Desing - Presentación de servicios web"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
