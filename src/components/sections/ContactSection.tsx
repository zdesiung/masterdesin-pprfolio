"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_INFO, SITE_CONFIG } from "@/data/portfolio";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function ContactItemIcon({ id }: { id: "phone" | "email" | "address" }) {
  switch (id) {
    case "phone":
      return <Phone size={20} aria-hidden="true" />;
    case "email":
      return <Mail size={20} aria-hidden="true" />;
    case "address":
      return <MapPin size={20} aria-hidden="true" />;
  }
}

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormState>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setFeedback("Por favor completa tu nombre, correo electrónico y mensaje.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus("error");
      setFeedback("Por favor ingresa un correo electrónico válido.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(SITE_CONFIG.formSubmitEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject || "Nuevo contacto desde Master Desing Web",
          message: trimmedMessage,
          _captcha: "false",
        }),
      });

      if (!response.ok) {
        throw new Error("FormSubmit request failed");
      }

      setStatus("success");
      setFeedback(
        "¡Mensaje enviado con éxito! Nos pondremos en contacto contigo muy pronto."
      );
      setFormData(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        "No se pudo enviar el mensaje en este momento. Puedes escribirnos directamente por WhatsApp o correo."
      );
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <SectionHeading title="Contact Me" />

        <div className="contact-grid">
          <div className="contact-left">
            <h2>Let&apos;s discuss your project</h2>
            <ul className="contact-list">
              {CONTACT_INFO.map((item) => (
                <li key={item.id}>
                  <h3>
                    <ContactItemIcon id={item.id} />
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a href={item.href}>{item.value}</a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-right">
            <p className="contact-right-lead">
              I&apos;m always open to discussing product{" "}
              <span>design work or partnerships.</span>
            </p>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-field">
                <label htmlFor="contact-name">Nombre</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Tu nombre completo"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-email">Correo electrónico</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Asunto</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Diseño web, tienda online..."
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Mensaje</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Cuéntanos sobre tu proyecto..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  required
                />
              </div>

              {feedback && (
                <div
                  className={`form-status ${
                    status === "success" ? "success" : "error"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </div>
              )}

              <div>
                <button
                  className="btn"
                  type="submit"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}{" "}
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
