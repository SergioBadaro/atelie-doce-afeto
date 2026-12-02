import React, { useState } from "react";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { STORE_INFO, WHATSAPP_NUMBER } from "../data/products";

const formatCurrency = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [customerName, setCustomerName] = useState("");
  const [deliveryType, setDeliveryType] = useState("Retirada no Ateliê");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleCheckout = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (cartItems.length === 0) {
      setErrorMsg("Adicione pelo menos um item à sacola antes de enviar.");
      return;
    }

    if (!customerName.trim()) {
      setErrorMsg("Por favor, informe seu nome para o pedido.");
      return;
    }

    if (deliveryType === "Entrega (Delivery)" && !address.trim()) {
      setErrorMsg("Por favor, informe o endereço para entrega.");
      return;
    }

    const lines = [
      `Olá, *${STORE_INFO.name}*! Gostaria de fazer uma encomenda:`,
      "",
      "*Itens escolhidos:*",
      ...cartItems.map(
        (item) =>
          `• ${item.quantity}x ${item.name} — ${formatCurrency(
            item.price * item.quantity
          )}`
      ),
      "",
      `*Total estimado:* ${formatCurrency(total)}`,
      `*Cliente:* ${customerName.trim()}`,
      `*Recebimento:* ${deliveryType}`,
    ];

    if (deliveryType === "Entrega (Delivery)") {
      lines.push(`*Endereço:* ${address.trim()}`);
    }

    if (notes.trim()) {
      lines.push(`*Observações:* ${notes.trim()}`);
    }

    lines.push(
      "",
      "_Pedido enviado pelo site (pagamento e confirmação de horário combinados por aqui)._"
    );

    const encodedMessage = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClearCart();
    setCustomerName("");
    setAddress("");
    setNotes("");
    onClose();
  };

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <aside className="cart-drawer" aria-label="Sacola de compras">
        <div className="cart-header">
          <h3>Sua Sacola</h3>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Fechar sacola"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={42} strokeWidth={1.5} />
              <p>Sua sacola ainda está vazia.</p>
              <span>Escolha bolos ou docinhos no cardápio para começar.</span>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <span className="cart-item-price">
                    {formatCurrency(item.price * item.quantity)}
                  </span>

                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      aria-label="Diminuir quantidade"
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      aria-label="Aumentar quantidade"
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="Remover item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <form className="cart-footer" onSubmit={handleCheckout}>
            <div className="customer-form">
              <label htmlFor="customerName">Seu Nome *</label>
              <input
                id="customerName"
                type="text"
                placeholder="Ex: Ana Paula"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />

              <label htmlFor="deliveryType">Como deseja receber?</label>
              <select
                id="deliveryType"
                value={deliveryType}
                onChange={(e) => setDeliveryType(e.target.value)}
              >
                <option value="Retirada no Ateliê">Retirada no Ateliê</option>
                <option value="Entrega (Delivery)">Entrega (Delivery)</option>
              </select>

              {deliveryType === "Entrega (Delivery)" && (
                <div>
                  <label htmlFor="customerAddress">Endereço de Entrega *</label>
                  <input
                    id="customerAddress"
                    type="text"
                    placeholder="Rua, número, bairro..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              )}

              <label htmlFor="orderNotes">Observações (opcional)</label>
              <textarea
                id="orderNotes"
                rows={2}
                placeholder="Data desejada, mensagem no bolo, alergias..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {errorMsg && <p className="form-error">{errorMsg}</p>}

            <div className="cart-total">
              <span>Total estimado</span>
              <strong>{formatCurrency(total)}</strong>
            </div>

            <p className="payment-note">
              Sem pagamento pelo site: valores, taxa de entrega e horário são
              combinados diretamente no WhatsApp.
            </p>

            <button type="submit" className="btn btn-whatsapp btn-full">
              <MessageCircle size={20} />
              Enviar Pedido no WhatsApp
            </button>
          </form>
        )}
      </aside>
    </>
  );
}
