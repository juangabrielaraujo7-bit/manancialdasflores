import fs from "node:fs";
import path from "node:path";

const PLACEHOLDER = "/images/products/buque-placeholder.jpg";

const flowerSets = {
  flores: [
    ["Rosas Vermelhas", "rosas vermelhas", 20, "Um maço de rosas vermelhas selecionadas a fresco, símbolo clássico de paixão e admiração."],
    ["Girassóis do Campo", "girassóis", 6, "Girassóis vibrantes que trazem luz e alegria para qualquer ambiente."],
    ["Lírios Brancos", "lírios brancos", 8, "Lírios brancos perfumados, elegantes e cheios de pureza."],
    ["Orquídeas Phalaenopsis", "orquídeas", 2, "Orquídeas delicadas em vaso, sofisticação que dura semanas."],
    ["Tulipas Holandesas", "tulipas", 15, "Tulipas coloridas importadas, um toque de frescor europeu."],
    ["Gérberas Coloridas", "gérberas", 12, "Gérberas alegres em tons variados, ideais para iluminar o dia."],
    ["Astromélias Mistas", "astromélias", 15, "Astromélias resistentes e vibrantes, perfeitas para durar mais tempo em casa."],
    ["Hortênsias Azuis", "hortênsias", 3, "Hortênsias azuis exuberantes, volume e delicadeza em uma única flor."],
  ],
  buques: [
    ["Buquê Clássico de Rosas", "rosas", 24, "Buquê tradicional de rosas vermelhas com folhagens nobres, embrulhado à mão."],
    ["Buquê Encanto Rosé", "rosas rosé", 18, "Combinação suave de rosas rosé e flores de campo em tons pastéis."],
    ["Buquê Girassol Radiante", "girassóis", 9, "Buquê alegre de girassóis com toques de folhagem verde."],
    ["Buquê Jardim Perfumado", "lírios e rosas", 14, "Mistura perfumada de lírios brancos e rosas em harmonia."],
    ["Buquê Primavera Colorida", "flores mistas", 20, "Buquê multicolorido com o melhor das flores da estação."],
    ["Buquê Elegância Branca", "flores brancas", 16, "Composição sofisticada em tons de branco e verde."],
    ["Buquê Tropical Vibrante", "flores tropicais", 12, "Cores intensas e formas exóticas para quem ama o inusitado."],
    ["Buquê Doce Romance", "rosas e astromélias", 18, "Rosas e astromélias combinadas em um buquê romântico e delicado."],
  ],
  arranjos: [
    ["Arranjo Jardim Encantado", "flores mistas", 22, "Arranjo em vaso de cerâmica com composição inspirada em jardins europeus."],
    ["Arranjo Executivo Elegance", "rosas e folhagens", 18, "Arranjo sóbrio e sofisticado, ideal para escritórios e recepções."],
    ["Arranjo Alto Astral", "gérberas e girassóis", 14, "Cores vibrantes que trazem energia positiva para qualquer espaço."],
    ["Arranjo Romance Eterno", "rosas vermelhas", 24, "Rosas vermelhas dispostas em arranjo baixo, elegante para mesas de jantar."],
    ["Arranjo Zen Branco", "orquídeas e lírios", 20, "Composição minimalista em tons de branco, perfeita para ambientes zen."],
    ["Arranjo Outono Dourado", "flores do campo", 16, "Tons terrosos e dourados que remetem à beleza do outono."],
  ],
  cestas: [
    ["Cesta Doce Presente", "flores e chocolates", 30, "Cesta com flores frescas e seleção de chocolates finos."],
    ["Cesta Café da Manhã Floral", "flores e café", 28, "Cesta especial com flores, café gourmet e biscoitos artesanais."],
    ["Cesta Bem-Estar Aromático", "flores e velas", 26, "Cesta relaxante com flores, vela aromática e sabonetes perfumados."],
    ["Cesta Celebração Premium", "flores e espumante", 40, "Cesta sofisticada com flores selecionadas e espumante para brindar."],
    ["Cesta Mimos & Flores", "flores e mimos", 22, "Cesta charmosa com pequenos mimos e flores da estação."],
  ],
  presentes: [
    ["Urso de Pelúcia com Flores", "pelúcia e rosas", 20, "Urso de pelúcia fofo acompanhado de um mimo floral."],
    ["Caixa de Chocolates e Flores", "chocolates e flores", 18, "Caixa de chocolates finos combinada com flores frescas."],
    ["Vela Aromática e Buquê", "velas e flores", 16, "Vela aromática artesanal acompanhada de um pequeno buquê."],
    ["Kit Spa e Flores", "spa e flores", 24, "Kit relaxante com produtos de spa e flores selecionadas."],
    ["Cartão + Flor Avulsa", "cartão e flor", 10, "Um cartão personalizado com uma flor avulsa à escolha."],
  ],
  aniversario: [
    ["Buquê Festa Colorida", "flores mistas", 16, "Buquê animado e colorido, perfeito para celebrar aniversários."],
    ["Arranjo Parabéns Vibrante", "gérberas e girassóis", 18, "Arranjo alegre com cores vibrantes para comemorar a data especial."],
    ["Cesta Aniversário Doce", "flores e doces", 26, "Cesta com flores e docinhos para adoçar o dia do aniversariante."],
    ["Buquê Alegria Tropical", "flores tropicais", 15, "Composição tropical cheia de cor para um aniversário inesquecível."],
  ],
  romanticas: [
    ["Buquê Paixão Vermelha", "rosas vermelhas", 26, "Rosas vermelhas em buquê denso, para declarações intensas de amor."],
    ["Arranjo Amor Perfeito", "rosas e lírios", 24, "Combinação romântica de rosas e lírios perfumados."],
    ["Buquê Pedido de Desculpas", "rosas rosé", 20, "Buquê delicado pensado para reconquistar e emocionar."],
    ["Caixa Romance com Rosas", "rosas em caixa", 30, "Rosas nobres dispostas em caixa premium, um clássico do romance."],
  ],
  casamento: [
    ["Buquê de Noiva Clássico", "rosas brancas", 45, "Buquê de noiva em rosas brancas, elegância atemporal para o grande dia."],
    ["Buquê de Noiva Boho", "flores do campo", 42, "Buquê estilo boho com flores silvestres e folhagens soltas."],
    ["Arranjo de Mesa para Casamento", "flores mistas", 32, "Arranjo baixo para mesas de convidados, sofisticado e discreto."],
    ["Buquê de Madrinha", "astromélias e rosas", 28, "Buquê complementar para madrinhas, em harmonia com a decoração."],
  ],
  condolencias: [
    ["Coroa de Flores Tradicional", "flores brancas", 60, "Coroa de flores tradicional para prestar uma última homenagem."],
    ["Arranjo de Condolências Branco", "lírios e flores brancas", 38, "Arranjo sóbrio em tons de branco, símbolo de paz e respeito."],
    ["Buquê de Pêsames", "flores brancas e verdes", 32, "Buquê discreto para expressar solidariedade em momentos difíceis."],
  ],
};

const categoryOccasions = {
  flores: ["dia a dia", "decoração"],
  buques: ["presente", "aniversário", "romance"],
  arranjos: ["decoração", "escritório"],
  cestas: ["presente", "aniversário"],
  presentes: ["presente", "aniversário", "romance"],
  aniversario: ["aniversário"],
  romanticas: ["romance", "casal"],
  casamento: ["casamento"],
  condolencias: ["condolências"],
};

function slugify(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

let counter = 1;
const products = [];

for (const [categorySlug, items] of Object.entries(flowerSets)) {
  items.forEach(([name, flowerTag, basePrice, description]) => {
    const id = `prod-${String(counter).padStart(3, "0")}`;
    const slug = slugify(name);
    const sku = `MDF-${categorySlug.slice(0, 3).toUpperCase()}-${String(counter).padStart(3, "0")}`;
    const bestSeller = counter % 7 === 0;
    const isNew = counter % 5 === 0;
    const onSale = counter % 6 === 0;
    const price = Math.round((basePrice + (counter % 5) * 3.9) * 100) / 100;
    const compareAtPrice = onSale ? Math.round(price * 1.22 * 100) / 100 : undefined;

    products.push({
      id,
      slug,
      sku,
      name,
      shortDescription: description,
      description: `${description} Composição especial de ${flowerTag}, escolhida a dedo pela equipe do Manancial das Flores para garantir frescor e durabilidade. Ideal para presentear ou decorar com sofisticação, entregamos com todo cuidado na Freguesia do Ó, Pirituba e região da Zona Norte de São Paulo.`,
      categorySlug,
      price,
      ...(compareAtPrice ? { compareAtPrice } : {}),
      tags: [flowerTag, categorySlug, "flores frescas", "entrega rápida"],
      occasions: categoryOccasions[categorySlug],
      image: PLACEHOLDER,
      ...(bestSeller ? { bestSeller: true } : {}),
      ...(isNew ? { isNew: true } : {}),
      ...(onSale ? { onSale: true } : {}),
    });

    counter++;
  });
}

const header = `import type { Product } from "./types";\n\n// Gerado automaticamente por scripts/generate-products.mjs\n// Todos os produtos usam a mesma imagem temporária ate as fotos reais serem adicionadas.\nexport const products: Product[] = `;

const footer = `;\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(categorySlug: string): Product[] {\n  return products.filter((p) => p.categorySlug === categorySlug);\n}\n\nexport function getRelatedProducts(product: Product, limit = 4): Product[] {\n  return products\n    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)\n    .slice(0, limit);\n}\n\nexport function getBestSellers(limit = 8): Product[] {\n  return products.filter((p) => p.bestSeller).slice(0, limit);\n}\n\nexport function getNewArrivals(limit = 8): Product[] {\n  return products.filter((p) => p.isNew).slice(0, limit);\n}\n\nexport function getOnSaleProducts(limit = 8): Product[] {\n  return products.filter((p) => p.onSale).slice(0, limit);\n}\n\nexport function searchProducts(query: string): Product[] {\n  const q = query.trim().toLowerCase();\n  if (!q) return [];\n  return products.filter((p) =>\n    p.name.toLowerCase().includes(q) ||\n    p.tags.some((t) => t.toLowerCase().includes(q)) ||\n    p.categorySlug.toLowerCase().includes(q)\n  );\n}\n`;

const out = header + JSON.stringify(products, null, 2) + footer;

const outPath = path.resolve("src/lib/products.ts");
fs.writeFileSync(outPath, out, "utf-8");
console.log(`Wrote ${products.length} products to ${outPath}`);
