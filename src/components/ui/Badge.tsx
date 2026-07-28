export type BadgeVariant = "sale" | "new" | "bestseller";

const variantStyles: Record<BadgeVariant, string> = {
  sale: "bg-brand-ink text-brand-cream",
  new: "bg-brand-accent text-brand-ink",
  bestseller: "bg-white text-brand-ink border border-brand-accent",
};

const variantLabels: Record<BadgeVariant, string> = {
  sale: "Promoção",
  new: "Novidade",
  bestseller: "Mais Vendido",
};

export default function Badge({ variant }: { variant: BadgeVariant }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium tracking-wide shadow-sm ${variantStyles[variant]}`}
    >
      {variantLabels[variant]}
    </span>
  );
}
