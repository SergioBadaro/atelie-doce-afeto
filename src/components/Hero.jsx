import React from "react";
import { STORE_INFO } from "../data/products";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="badge">Feito à mão todos os dias</span>
          <h1>{STORE_INFO.tagline}</h1>
          <p>{STORE_INFO.description}</p>
          <div className="hero-buttons">
            <a href="#cardapio" className="btn btn-primary">
              Ver Cardápio
            </a>
            <a href="#historia" className="btn btn-outline">
              Conhecer o Ateliê
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
            alt="Bolo artesanal de chocolate decorado com frutas frescas"
          />
        </div>
      </div>
    </section>
  );
}
