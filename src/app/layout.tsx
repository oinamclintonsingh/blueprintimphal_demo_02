import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/shared/SmoothScrollProvider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { BRAND, CONTACT_INFO, SITE_URL } from "@/data/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171717",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.fullName} | Architecture, Interior Design & Construction in Imphal`,
    template: `%s | ${BRAND.fullName}`,
  },
  description:
    "Blueprint Imphal Designs and Build is an architecture, interior design, modular kitchen, custom furniture, and turnkey construction studio in Imphal, Manipur.",
  keywords: [
    "Interior Designer in Imphal",
    "Architecture Firm in Imphal",
    "Modular Kitchen in Manipur",
    "Interior Design in Manipur",
    "Construction Company in Imphal",
    "Turnkey Construction in Manipur",
    "Blueprint Imphal Designs and Build",
  ],
  authors: [{ name: BRAND.fullName }],
  creator: BRAND.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BRAND.fullName,
    title: `${BRAND.fullName} — ${BRAND.tagline}`,
    description: BRAND.message,
    images: [
      {
        url: "/images/hero/hero-residence.jpg",
        width: 1408,
        height: 768,
        alt: "Contemporary residence architecture by Blueprint Imphal Designs and Build",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.fullName} — ${BRAND.tagline}`,
    description: BRAND.message,
    images: ["/images/hero/hero-residence.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ArchitectureFirm",
  name: BRAND.fullName,
  alternateName: BRAND.shortName,
  description: BRAND.message,
  url: SITE_URL,
  telephone: CONTACT_INFO.phoneDisplay,
  email: CONTACT_INFO.email,
  image: `${SITE_URL}/images/hero/hero-residence.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "1st Floor, Tiddim Road, Above A To Z Restaurant, Kwakeithel Thokchom Leikai",
    addressLocality: "Imphal",
    addressRegion: "Manipur",
    postalCode: "795001",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Imphal" },
    { "@type": "State", name: "Manipur" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:30",
      closes: "17:00",
    },
  ],
  sameAs: [CONTACT_INFO.instagramUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-offwhite text-charcoal selection:bg-copper selection:text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <SmoothScrollProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton variant="floating" />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
