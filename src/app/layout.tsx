import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE_URL, company, socials } from "@/data/site";

// Every page is prerendered at build time; nothing here reads the request.
export const ensureStatic = "navigation";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });

const description =
  "dsl – douglas & sons (pvt) ltd. Sri Lanka's trusted importer and distributor of genuine auto parts, tyres, batteries, power tools, industrial and renewable energy solutions since 1980.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "dsl – douglas & sons (pvt) ltd. | Auto & Industrial Solutions", template: "%s | dsl – douglas & sons" },
  description,
  applicationName: "dsl",
  openGraph: {
    type: "website",
    siteName: "dsl – douglas & sons (pvt) ltd.",
    locale: "en_LK",
    images: [{ url: "/img/hero-banner-1440.webp", alt: "dsl – auto and industrial solutions" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#034c8c" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  alternateName: ["dsl", "douglas & sons (pvt) ltd."],
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  email: company.email,
  telephone: company.phone,
  foundingDate: "1980",
  address: {
    "@type": "PostalAddress",
    streetAddress: "290/25, Sri Sangaraja Mawatha",
    addressLocality: "Colombo 10",
    addressCountry: "LK",
  },
  sameAs: socials.filter((s) => s.icon !== "whatsapp").map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
