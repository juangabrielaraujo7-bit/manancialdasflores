import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-app flex flex-col items-center gap-6 py-24 text-center">
      <span className="text-6xl" aria-hidden="true">
        🥀
      </span>
      <h1 className="section-title">Página não encontrada</h1>
      <p className="max-w-md text-brand-ink-light">
        A página que você procura não existe ou foi movida. Que tal voltar e escolher lindas
        flores para presentear?
      </p>
      <Link href="/" className="btn-primary">
        Voltar para a loja
      </Link>
    </div>
  );
}
