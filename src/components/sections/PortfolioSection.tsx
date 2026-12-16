"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Send, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  SITE_CONFIG,
} from "@/data/portfolio";
import type { PortfolioCategory, PortfolioProject } from "@/types/portfolio";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <SectionHeading title="Portfolio" />

        <div className="portfolio-content">
          <div
            className="portfolio-filters"
            role="group"
            aria-label="Filtrar proyectos por categoría"
          >
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill${
                  activeCategory === category ? " active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="portfolio-list">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="img-card"
                onClick={() => setSelectedProject(project)}
                aria-label={`Ver detalle del proyecto ${project.title}`}
              >
                <div className="overlay" />
                <div className="info">
                  <h3>{project.title}</h3>
                  <span>{project.subtitle}</span>
                </div>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Let's Talk About Your Next Project Banner */}
      <div className="get-in-touch sub-section">
        <div className="container">
          <div className="contact-card">
            <div className="title">
              <h4>Let&apos;s Talk</h4>
              <h3>About Your</h3>
              <h2>Next Project</h2>
            </div>
            <div className="contact-btn">
              <a
                href={SITE_CONFIG.whatsappUrl}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get In Touch <Send size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="modal-card portfolio-modal-body">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar detalle del proyecto"
            >
              <X size={20} />
            </button>

            <h3 id="portfolio-modal-title">{selectedProject.title}</h3>
            <span className="portfolio-modal-subtitle">
              {selectedProject.category} · {selectedProject.subtitle}
            </span>

            <div className="portfolio-modal-image">
              <Image
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fill
                sizes="(max-width: 768px) 95vw, 560px"
              />
            </div>

            <p>{selectedProject.description}</p>

            <div className="portfolio-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="portfolio-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
