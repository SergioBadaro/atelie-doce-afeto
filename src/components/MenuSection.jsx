import React, { useState } from "react";
import { Plus } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/products";

const formatCurrency = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function MenuSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("todos");

  const filteredProducts =
    activeCategory === "todos"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="cardapio" className="menu">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Nosso Cardápio</span>
          <h2>Escolha suas delícias</h2>
          <p>
            Monte sua sacola à vontade e finalize o pedido diretamente no
            WhatsApp do ateliê.
          </p>
        </div>

        <div className="category-filters" role="tablist" aria-label="Categorias do cardápio">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`filter-btn ${activeCategory === category.id ? "active" : ""}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>

              <div className="product-body">
                <div className="product-top">
                  <h3>{product.name}</h3>
                  <span className="product-unit">{product.unit}</span>
                </div>
                <p className="product-description">{product.description}</p>

                <div className="product-footer">
                  <strong className="product-price">
                    {formatCurrency(product.price)}
                  </strong>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onAddToCart(product)}
                  >
                    <Plus size={16} />
                    Adicionar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
