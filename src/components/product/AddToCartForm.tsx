"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";

export default function AddToCartForm({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem(product, quantity, message.trim() || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    addItem(product, quantity, message.trim() || undefined);
    router.push("/carrinho");
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <label htmlFor="quantity" className="mb-2 block text-sm font-medium text-brand-ink">
          Quantidade
        </label>
        <div className="flex w-fit items-center rounded-full border border-brand-accent">
          <button
            type="button"
            aria-label="Diminuir quantidade"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-brand-ink"
          >
            −
          </button>
          <span id="quantity" className="w-10 text-center text-brand-ink">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Aumentar quantidade"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-10 w-10 items-center justify-center text-lg text-brand-ink"
          >
            +
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="personalized-message" className="mb-2 block text-sm font-medium text-brand-ink">
          Mensagem personalizada (opcional)
        </label>
        <textarea
          id="personalized-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          maxLength={200}
          placeholder="Escreva uma mensagem para o cartão que acompanha o presente..."
          className="w-full rounded-2xl border border-brand-accent bg-white px-4 py-3 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <button type="button" onClick={handleBuyNow} className="btn-primary">
          Comprar Agora
        </button>
        <button type="button" onClick={handleAddToCart} className="btn-secondary">
          {added ? "Adicionado!" : "Adicionar ao Carrinho"}
        </button>
      </div>
    </div>
  );
}
