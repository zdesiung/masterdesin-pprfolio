"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileCode2,
  FileText,
  Palette,
  PencilRuler,
  X,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_LIST } from "@/data/portfolio";
import type { ServiceIconKey, ServiceItem } from "@/types/portfolio";

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  switch (icon) {
    case "ui-ux":
      return <PencilRuler size={42} className="service-card-icon" aria-hidden="true" />;
    case "branding":
      return <Palette size={42} className="service-card-icon" aria-hidden="true" />;
    case "web-dev":
      return <FileCode2 size={42} className="service-card-icon" aria-hidden="true" />;
    case "content":
      return <FileText size={42} className="service-card-icon" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedService) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

  return (
    <section className="services section" id="services">
      <div className="container">
        <SectionHeading title="Services" />

        <div className="services-content">
          <div className="services-description">
            <h3>What I provide</h3>
          </div>

          <ul className="service-list">
            {SERVICES_LIST.map((service) => (
              <li key={service.id}>
                <article className="service-card">
                  <div>
                    <ServiceIcon icon={service.icon} />
                    <h3>{service.title}</h3>
                  </div>

                  <button
                    type="button"
                    className="learn-more-btn"
                    onClick={() => setSelectedService(service)}
                    aria-label={`Ver más detalles sobre ${service.title}`}
                  >
                    Learn more{" "}
                    <ArrowRight size={18} className="learn-more-arrow" />
                  </button>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {selectedService && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedService(null);
            }
          }}
        >
          <div className="modal-card service-modal-body">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedService(null)}
              aria-label="Cerrar modal de servicio"
            >
              <X size={20} />
            </button>

            <h3 id="service-modal-title">{selectedService.modalTitle}</h3>
            <h4>{selectedService.question}</h4>
            <p>{selectedService.description}</p>

            <h4>What I provide</h4>
            <ul>
              {selectedService.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
