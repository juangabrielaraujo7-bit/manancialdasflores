import type { ShippingQuote } from "./types";

/**
 * Tabela interna simplificada por faixa de CEP, priorizando a zona norte de
 * São Paulo (Freguesia do Ó / Pirituba). Pensada para ser substituída
 * futuramente por uma integração real (Correios, Melhor Envio etc.) sem
 * alterar a assinatura de `quoteShippingByCep`.
 */
const CEP_ZONES: { prefixes: string[]; zone: string; price: number; estimatedDays: string }[] = [
  {
    prefixes: ["0290", "0291", "0292", "0293"],
    zone: "Freguesia do Ó",
    price: 9.9,
    estimatedDays: "1 dia útil",
  },
  {
    prefixes: ["0500", "0501", "0502", "0503", "0504", "0505"],
    zone: "Pirituba",
    price: 12.9,
    estimatedDays: "1 dia útil",
  },
  {
    prefixes: ["02", "03", "05"],
    zone: "Zona Norte de São Paulo",
    price: 15.9,
    estimatedDays: "1 a 2 dias úteis",
  },
  {
    prefixes: ["01", "04", "08", "09"],
    zone: "São Paulo (Capital)",
    price: 19.9,
    estimatedDays: "2 dias úteis",
  },
];

const DEFAULT_ZONE = {
  zone: "Grande São Paulo",
  price: 27.9,
  estimatedDays: "3 a 5 dias úteis",
};

export function isValidCep(cep: string): boolean {
  return /^\d{5}-?\d{3}$/.test(cep.trim());
}

export function normalizeCep(cep: string): string {
  return cep.replace(/\D/g, "");
}

export function quoteShippingByCep(rawCep: string): ShippingQuote | null {
  if (!isValidCep(rawCep)) return null;
  const digits = normalizeCep(rawCep);

  for (const zone of CEP_ZONES) {
    const match = zone.prefixes.some((prefix) => digits.startsWith(prefix));
    if (match) {
      return {
        cep: digits,
        zone: zone.zone,
        price: zone.price,
        estimatedDays: zone.estimatedDays,
      };
    }
  }

  return {
    cep: digits,
    zone: DEFAULT_ZONE.zone,
    price: DEFAULT_ZONE.price,
    estimatedDays: DEFAULT_ZONE.estimatedDays,
  };
}
