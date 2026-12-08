import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://gadget-x-store.vercel.app";
const seoTitle = "Gadget X Nigeria | Buy iPhones, Samsung Phones & Tablets";
const seoDescription =
  "Shop iPhones, Samsung smartphones, tablets and tech accessories in Nigeria at Gadget X Easy Buy. Choose the 30% upfront payment option and spread the remaining balance over five months, subject to the store's terms.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seoTitle, template: "%s | Gadget X Nigeria" },
  description: seoDescription,
  applicationName: "Gadget X Easy Buy",
  keywords: [
    "Gadget X Nigeria",
    "Gadget X Easy Buy",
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
    siteName: "Gadget X Easy Buy",
    title: seoTitle,
    description: seoDescription,
    images: [{
      url: "/og-image.svg",
      width: 1200,
      height: 630,
      type: "image/svg+xml",
      alt: "Gadget X Easy Buy brand logo",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/og-image.svg"],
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
  name: "Gadget X",
  alternateName: "Gadget X Easy Buy",
  description: seoDescription,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  image: `${siteUrl}/og-image.svg`,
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
