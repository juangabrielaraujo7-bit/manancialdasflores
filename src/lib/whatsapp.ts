import { company } from "./company";
import { formatBRL } from "./format";
import type { CartItem, ShippingQuote } from "./types";

export interface CheckoutCustomer {
  name: string;
  phone: string;
  address: string;
  cep: string;
  notes?: string;
}

export function buildWhatsAppOrderMessage(
  customer: CheckoutCustomer,
  items: CartItem[],
  shipping: ShippingQuote | null
): string {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingPrice = shipping?.price ?? 0;
  const total = subtotal + shippingPrice;

  const lines: string[] = [];
  lines.push(`*Novo Pedido - ${company.name}*`);
  lines.push("");
  lines.push("*Dados do Cliente*");
  lines.push(`Nome: ${customer.name}`);
  lines.push(`Telefone: ${customer.phone}`);
  lines.push(`Endereço: ${customer.address}`);
  lines.push(`CEP: ${customer.cep}`);
  lines.push("");
  lines.push("*Itens do Pedido*");
  items.forEach((item, idx) => {
    lines.push(`${idx + 1}. ${item.name} (x${item.quantity}) - ${formatBRL(item.price * item.quantity)}`);
    if (item.personalizedMessage) {
      lines.push(`   Mensagem: "${item.personalizedMessage}"`);
    }
  });
  lines.push("");
  lines.push("*Resumo*");
  lines.push(`Subtotal: ${formatBRL(subtotal)}`);
  if (shipping) {
    lines.push(`Frete (${shipping.zone}, ${shipping.estimatedDays}): ${formatBRL(shippingPrice)}`);
  } else {
    lines.push("Frete: a combinar");
  }
  lines.push(`*Total: ${formatBRL(total)}*`);

  if (customer.notes) {
    lines.push("");
    lines.push("*Observações*");
    lines.push(customer.notes);
  }

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = company.whatsappNumber): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encoded}`;
}
