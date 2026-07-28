"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatBRL } from "@/lib/format";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-app py-16 text-center">
        <Breadcrumb items={[{ label: "Carrinho" }]} />
        <h1 className="section-title mt-6">Seu carrinho está vazio</h1>
        <p className="mt-2 text-brand-ink-light">Que tal escolher algumas flores para presentear?</p>
        <Link href="/" className="btn-primary mt-6 inline-flex">
          Continuar comprando
        </Link>
      </div>
    );
  }

  return (
    <div className="container-app py-10">
      <Breadcrumb items={[{ label: "Carrinho" }]} />
      <h1 className="section-title mt-4">Seu carrinho</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
        <ul className="flex flex-col gap-4">
          {items.map((item) => (
            <li
              key={item.productId + (item.personalizedMessage ?? "")}
              className="card-surface flex gap-4 p-4"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/produto/${item.slug}`} className="font-medium text-brand-ink hover:underline">
                    {item.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    aria-label={`Remover ${item.name} do carrinho`}
                    className="text-sm text-brand-ink-light hover:text-red-600"
                  >
                    Remover
                  </button>
                </div>
                {item.personalizedMessage && (
                  <p className="mt-1 text-xs text-brand-ink-light">
                    Mensagem: &ldquo;{item.personalizedMessage}&rdquo;
                  </p>
                )}
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center rounded-full border border-brand-accent">
                    <button
                      type="button"
                      aria-label="Diminuir quantidade"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center text-brand-ink"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm text-brand-ink">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Aumentar quantidade"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center text-brand-ink"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-medium text-brand-ink">
                    {formatBRL(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="card-surface h-fit p-6">
          <h2 className="font-serif text-xl text-brand-ink">Resumo do pedido</h2>
          <div className="mt-4 flex justify-between text-brand-ink-light">
            <span>Subtotal</span>
            <span>{formatBRL(subtotal)}</span>
          </div>
          <p className="mt-1 text-xs text-brand-ink-light">O frete será calculado no checkout.</p>
          <Link href="/checkout" className="btn-primary mt-6 flex w-full">
            Finalizar Pedido
          </Link>
          <Link href="/" className="btn-secondary mt-3 flex w-full">
            Continuar comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
