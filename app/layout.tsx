import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://gadget-x-store-website-page1.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gadget X Easy Buy | Phones, Tablets & Tech Accessories",
    template: "%s | Gadget X Easy Buy",
  },
  description: "Shop smartphones, tablets and everyday tech at Gadget X. Easy Buy lets eligible customers start with 30% upfront and spread the remaining balance over five months.",
  applicationName: "Gadget X Easy Buy",
  keywords: [
    "Gadget X", "Gadget X Easy Buy", "gadgets in Nigeria", "smartphones Nigeria",
    "iPhone Nigeria", "Samsung phones Nigeria", "phone accessories", "buy gadgets",
    "30 percent upfront gadget payment", "flexible gadget payment plan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Gadget X Easy Buy",
    title: "Gadget X Easy Buy | Good tech. More manageable.",
    description: "Explore smartphones, tablets and everyday tech essentials. Start with 30% upfront and spread the remaining balance over five months, subject to the agreed plan.",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Gadget X Easy Buy — Good tech. More manageable." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gadget X Easy Buy | Good tech. More manageable.",
    description: "Shop phones, tablets and tech essentials with Gadget X Easy Buy.",
    images: ["/og-image.svg"],
  },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  name: "Gadget X",
  alternateName: "Gadget X Easy Buy",
  description: "An online gadget store offering smartphones, tablets and accessories, with an optional 30% upfront payment plan and remaining balance over five months.",
  url: siteUrl,
  email: "gadgetxeasybuy@gmail.com",
  telephone: "+2347043204941",
  areaServed: { "@type": "Country", name: "Nigeria" },
  priceCurrency: "NGN",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }} />
        {children}
      </body>
    </html>
  );
}
