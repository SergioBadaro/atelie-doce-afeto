import React from "react";
import { MessageCircle } from "lucide-react";
import { STORE_INFO, WHATSAPP_NUMBER } from "../data/products";

export default function FloatingWhatsapp() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, ${STORE_INFO.name}! Gostaria de saber mais sobre o cardápio e encomendas.`
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Falar no WhatsApp"
      title="Falar no WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
