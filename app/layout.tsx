import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://gadget-x-store.vercel.app";
const seoTitle = "Gadget-X Easy Buy | Nigeria";
const seoDescription =
  "Shop iPhones, Samsung smartphones, tablets and tech accessories in Nigeria at Gadget X Easy Buy. Choose the 30% upfront payment option and spread the remaining balance over five months, subject to the store's terms.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seoTitle, template: "%s | Gadget-X Easy Buy" },
  description: seoDescription,
  applicationName: "Gadget-X Easy Buy",
  keywords: [
    "Gadget-X Easy Buy",
    "Gadget X Nigeria",
    "buy phones in Nigeria",
    "iPhone Nigeria",
    "Samsung phones Nigeria",
    "buy tablets Nigeria",
    "tech accessories Nigeria",
    "30% upfront gadget payment",
    "flexible gadget payment plan Nigeria",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Gadget-X Easy Buy",
    title: seoTitle,
    description: seoDescription,
    images: [{
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
      alt: "Gadget X Easy Buy monochrome product collection banner",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  name: "Gadget-X Easy Buy",
  alternateName: "Gadget X",
  description: seoDescription,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  image: `${siteUrl}/og-image.jpg`,
  email: "gadgetxeasybuy@gmail.com",
  telephone: "+2347043204941",
  areaServed: { "@type": "Country", name: "Nigeria" },
  priceCurrency: "NGN",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <head>
        <meta name="google-site-verification" content="ISaBx3Mq1z2Cf0UCivlfGlDj2JuigNnFsCoOum35bsU" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }} />
        {children}
      </body>
    </html>
  );
}
