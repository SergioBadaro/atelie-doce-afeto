import React, { useState } from "react";
import { Cake, ShoppingBag, Menu, X } from "lucide-react";
import { STORE_INFO } from "../data/products";

export default function Header({ cartCount, onOpenCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="header">
      <div className="container header-content">
        <a href="#inicio" className="logo" onClick={closeMenu}>
          <Cake size={28} strokeWidth={2.2} />
          <span>{STORE_INFO.name}</span>
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
          <a href="#inicio" onClick={closeMenu}>
            Início
          </a>
          <a href="#historia" onClick={closeMenu}>
            Nossa História
          </a>
          <a href="#cardapio" onClick={closeMenu}>
            Cardápio
          </a>
          <a href="#contato" onClick={closeMenu}>
            Contato
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cart-btn"
            onClick={onOpenCart}
            aria-label="Abrir sacola de pedidos"
          >
            <ShoppingBag size={20} />
            <span className="cart-count">{cartCount}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Alternar menu mobile"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
