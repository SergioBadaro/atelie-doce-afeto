import React from "react";
import { Cake, Clock, MapPin, Info, MessageCircle } from "lucide-react";
import { STORE_INFO, WHATSAPP_NUMBER } from "../data/products";

export default function Footer() {
  const directWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, ${STORE_INFO.name}! Vim pelo site e gostaria de tirar uma dúvida / fazer uma encomenda.`
  )}`;

  return (
    <footer id="contato" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#inicio" className="logo footer-logo">
            <Cake size={26} />
            <span>{STORE_INFO.name}</span>
          </a>
          <p>
            Confeitaria artesanal focada em bolos caseiros, bolos de festa e
            docinhos feitos com cuidado em cada detalhe.
          </p>
        </div>

        <div className="footer-info">
          <h3>Atendimento & Encomendas</h3>
          <p>
            <Clock size={17} />
            <span>{STORE_INFO.hours}</span>
          </p>
          <p>
            <MapPin size={17} />
            <span>{STORE_INFO.pickupInfo}</span>
          </p>
          <p>
            <Info size={17} />
            <span>{STORE_INFO.leadTimeInfo}</span>
          </p>
        </div>

        <div className="footer-cta">
          <h3>Fale com a gente</h3>
          <p>
            Precisa de algo sob medida para aniversário, chá ou reunião? Chame
            diretamente no WhatsApp.
          </p>
          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={19} />
            Chamar no WhatsApp
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
