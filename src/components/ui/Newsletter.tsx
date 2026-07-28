"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Estrutura pronta para futura integração com provedor de e-mail marketing.
    setSubmitted(true);
  }

  return (
    <div className="card-surface flex flex-col items-center gap-4 px-6 py-10 text-center sm:px-12">
      <h3 className="section-title">Receba novidades e promoções</h3>
      <p className="max-w-md text-brand-ink-light">
        Cadastre seu e-mail e seja o primeiro a saber sobre lançamentos, datas especiais e ofertas exclusivas.
      </p>
      {submitted ? (
        <p className="font-medium text-brand-ink">Obrigado! Em breve você receberá nossas novidades.</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Seu e-mail
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu-email@exemplo.com"
            className="w-full rounded-full border border-brand-accent bg-white px-5 py-3 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
          />
          <button type="submit" className="btn-primary shrink-0">
            Quero receber
          </button>
        </form>
      )}
    </div>
  );
}
