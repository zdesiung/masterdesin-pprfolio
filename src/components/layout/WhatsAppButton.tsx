import { SocialIcon } from "@/components/ui/SocialIcon";
import { SITE_CONFIG } from "@/data/portfolio";

export function WhatsAppButton() {
  return (
    <a
      href={SITE_CONFIG.whatsappUrl}
      className="btn-wsp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Master Desing por WhatsApp"
      title="Escríbenos por WhatsApp"
    >
      <SocialIcon name="whatsapp" size={28} />
    </a>
  );
}
