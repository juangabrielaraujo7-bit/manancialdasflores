"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-app flex flex-col items-center gap-6 py-24 text-center">
      <span className="text-6xl" aria-hidden="true">
        🌷
      </span>
      <h1 className="section-title">Algo deu errado</h1>
      <p className="max-w-md text-brand-ink-light">
        Encontramos um problema inesperado. Tente novamente ou volte para a página inicial.
      </p>
      <button type="button" onClick={reset} className="btn-primary">
        Tentar novamente
      </button>
    </div>
  );
}
