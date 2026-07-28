import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import BackToTop from "@/components/layout/BackToTop";
import { company } from "@/lib/company";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: "Manancial das Flores | Floricultura na Freguesia do Ó e Pirituba",
    template: "%s | Manancial das Flores",
  },
  description:
    "Floricultura na Freguesia do Ó com entrega rápida para Pirituba e toda a Zona Norte de São Paulo. Buquês, arranjos, cestas e presentes com flores frescas.",
  keywords: [
    "floricultura Freguesia do Ó",
    "floricultura Pirituba",
    "floricultura Zona Norte",
    "flores Freguesia do Ó",
    "flores Pirituba",
    "entrega de flores Zona Norte",
    "buquês Freguesia do Ó",
    "buquês Pirituba",
    "flores Avenida Edgar Facó",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: company.name,
    title: "Manancial das Flores | Floricultura na Freguesia do Ó e Pirituba",
    description:
      "Buquês, arranjos, cestas e presentes com flores frescas. Entrega rápida na Freguesia do Ó, Pirituba e Zona Norte de São Paulo.",
    url: company.siteUrl,
    images: [
      {
        url: "/images/products/buque-placeholder.jpg",
        width: 1200,
        height: 1500,
        alt: "Buquê de flores do Manancial das Flores",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manancial das Flores | Floricultura na Freguesia do Ó e Pirituba",
    description:
      "Buquês, arranjos, cestas e presentes com flores frescas. Entrega rápida na Freguesia do Ó, Pirituba e Zona Norte de São Paulo.",
  },
  alternates: {
    canonical: "/",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Florist",
  name: company.name,
  image: `${company.siteUrl}/images/products/buque-placeholder.jpg`,
  "@id": company.siteUrl,
  url: company.siteUrl,
  telephone: company.phoneDisplay,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    postalCode: company.address.zip,
    addressCountry: "BR",
  },
  areaServed: company.serviceAreas,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "09:00",
      closes: "15:00",
    },
  ],
  sameAs: [company.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-brand-cream text-brand-ink">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <BackToTop />
        </CartProvider>
      </body>
    </html>
  );
}
