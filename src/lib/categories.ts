import type { Category } from "./types";

export const PLACEHOLDER_IMAGE = "/images/products/buque-placeholder.jpg";

export const categories: Category[] = [
  {
    slug: "flores",
    name: "Flores",
    shortName: "Flores",
    description:
      "Flores avulsas e em maços simples, selecionadas a fresco todos os dias para quem busca delicadeza em estado puro.",
    seoTitle: "Flores Frescas | Floricultura na Freguesia do Ó e Pirituba",
    seoDescription:
      "Compre flores frescas com entrega rápida na Freguesia do Ó, Pirituba e Zona Norte de São Paulo. Rosas, girassóis, lírios e mais.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "buques",
    name: "Buquês",
    shortName: "Buquês",
    description:
      "Buquês montados à mão com combinações exclusivas, perfeitos para presentear ou encantar quem você ama.",
    seoTitle: "Buquês de Flores | Entrega na Freguesia do Ó e Pirituba",
    seoDescription:
      "Buquês exclusivos para todas as ocasiões, com entrega rápida na Zona Norte de São Paulo. Peça agora pelo WhatsApp.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "arranjos",
    name: "Arranjos",
    shortName: "Arranjos",
    description:
      "Arranjos florais sofisticados para decorar ambientes, escritórios e eventos com muito bom gosto.",
    seoTitle: "Arranjos de Flores | Floricultura Zona Norte SP",
    seoDescription:
      "Arranjos florais elegantes para casa, escritório e eventos. Entrega rápida na Freguesia do Ó, Pirituba e região.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "cestas",
    name: "Cestas",
    shortName: "Cestas",
    description:
      "Cestas de flores, cafés e chocolates para presentear com generosidade em qualquer ocasião especial.",
    seoTitle: "Cestas de Flores e Presentes | Manancial das Flores",
    seoDescription:
      "Cestas presenteáveis com flores, chocolates e cafés. Entrega em toda a Zona Norte de São Paulo.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "presentes",
    name: "Presentes",
    shortName: "Presentes",
    description:
      "Presentes especiais que acompanham flores: ursos, chocolates, velas aromáticas e muito mais.",
    seoTitle: "Presentes com Flores | Floricultura Pirituba",
    seoDescription:
      "Kits de presente com flores para todas as ocasiões. Entrega rápida na Freguesia do Ó e Pirituba.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "aniversario",
    name: "Flores para Aniversário",
    shortName: "Aniversário",
    description:
      "Composições alegres e coloridas para celebrar mais um ano de vida com muito carinho.",
    seoTitle: "Flores para Aniversário | Entrega Zona Norte SP",
    seoDescription:
      "Flores e arranjos para aniversário com entrega rápida na Freguesia do Ó, Pirituba e Zona Norte de São Paulo.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "romanticas",
    name: "Flores Românticas",
    shortName: "Românticas",
    description:
      "Buquês e arranjos pensados para declarar amor, pedir desculpas ou simplesmente surpreender.",
    seoTitle: "Flores Românticas | Floricultura Freguesia do Ó",
    seoDescription:
      "Flores românticas para presentear quem você ama. Entrega rápida próxima à Avenida Edgar Facó e região.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "casamento",
    name: "Flores para Casamento",
    shortName: "Casamento",
    description:
      "Buquês de noiva, arranjos de mesa e decoração floral para tornar o grande dia ainda mais especial.",
    seoTitle: "Flores para Casamento | Manancial das Flores SP",
    seoDescription:
      "Decoração floral e buquês de noiva para casamentos na Zona Norte de São Paulo. Fale com nossa equipe.",
    image: PLACEHOLDER_IMAGE,
  },
  {
    slug: "condolencias",
    name: "Flores para Condolências",
    shortName: "Condolências",
    description:
      "Coroas e arranjos florais para prestar homenagem com respeito, discrição e sensibilidade.",
    seoTitle: "Flores para Condolências | Entrega Rápida Zona Norte",
    seoDescription:
      "Coroas de flores e arranjos para condolências com entrega rápida na Freguesia do Ó, Pirituba e região.",
    image: PLACEHOLDER_IMAGE,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
