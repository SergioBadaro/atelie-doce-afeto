import React from "react";
import { Heart, Clock } from "lucide-react";
import { STORE_INFO } from "../data/products";

export default function About() {
  return (
    <section id="historia" className="about">
      <div className="container about-grid">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80"
            alt="Preparação artesanal de receitas na confeitaria"
          />
        </div>

        <div className="about-text">
          <span className="section-subtitle">Nossa História</span>
          <h2>Uma cozinha pequena, mas cheia de propósito e sabor</h2>
          <p>
            O <strong>{STORE_INFO.name}</strong> nasceu na cozinha de casa,
            resgatando as receitas guardadas com carinho pela família e a vontade
            de adoçar encontros especiais.
          </p>
          <p>
            Trabalhamos em lotes pequenos e sob encomenda, sem pressa e sem
            conservantes artificiais. Cada fornada é pensada para entregar um
            doce fresquinho, acolhedor e com sabor de verdade.
          </p>

          <div className="features">
            <div className="feature-item">
              <Heart size={26} />
              <div>
                <strong>100% Artesanal</strong>
                <span>Receitas de família</span>
              </div>
            </div>

            <div className="feature-item">
              <Clock size={26} />
              <div>
                <strong>Sempre Fresquinho</strong>
                <span>Preparado sob encomenda</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
