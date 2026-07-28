"use client";

import { useState } from "react";
import { quoteShippingByCep, isValidCep } from "@/lib/shipping";
import { formatBRL } from "@/lib/format";
import type { ShippingQuote } from "@/lib/types";

export default function ShippingCalculator({
  onQuote,
}: {
  onQuote: (quote: ShippingQuote | null) => void;
}) {
  const [cep, setCep] = useState("");
  const [quote, setQuote] = useState<ShippingQuote | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleCalculate() {
    if (!isValidCep(cep)) {
      setError("Informe um CEP válido, ex: 02929-010");
      setQuote(null);
      onQuote(null);
      return;
    }
    const result = quoteShippingByCep(cep);
    setError(null);
    setQuote(result);
    onQuote(result);
  }

  return (
    <div className="rounded-2xl border border-brand-accent/40 bg-white/60 p-5">
      <p className="mb-3 font-medium text-brand-ink">Calcular frete e prazo</p>
      <div className="flex gap-2">
        <label htmlFor="cep-input" className="sr-only">
          Seu CEP
        </label>
        <input
          id="cep-input"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleCalculate();
            }
          }}
          placeholder="00000-000"
          inputMode="numeric"
          className="w-full max-w-[180px] rounded-full border border-brand-accent bg-white px-4 py-2 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
        />
        <button type="button" onClick={handleCalculate} className="btn-secondary !px-5 !py-2 text-sm">
          Calcular
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {quote && (
        <div className="mt-3 rounded-xl bg-brand-primary/40 p-3 text-sm text-brand-ink">
          <p>
            Região: <strong>{quote.zone}</strong>
          </p>
          <p>Prazo estimado: {quote.estimatedDays}</p>
          <p>Valor do frete: {formatBRL(quote.price)}</p>
        </div>
      )}
    </div>
  );
}
