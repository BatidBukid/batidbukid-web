import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Righteous } from "next/font/google";
import { LanguageProvider } from "./components/LanguageProvider";
import { MotionBootstrap } from "./components/MotionPrimitives";
import { Analytics } from "./components/Analytics";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const righteous = Righteous({
  variable: "--font-righteous",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://batidbukid.vercel.app";

const GOOGLE_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const viewport: Viewport = {
  themeColor: "#064e32",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BatidBukid | Connecting Filipino Agriculture",
    template: "%s | BatidBukid",
  },
  description:
    "Connecting Filipino farmers, suppliers, cooperatives, and buyers with market opportunities and agricultural knowledge.",
  keywords: [
    "BatidBukid",
    "Philippine agriculture",
    "Filipino farmers",
    "agricultural marketplace",
    "SULONG-TECH",
    "cooperatives",
    "farm to market",
    "agritech Philippines",
  ],
  authors: [{ name: "SULONG-TECH" }],
  creator: "SULONG-TECH",
  publisher: "BatidBukid",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    alternateLocale: ["fil_PH"],
    url: SITE_URL,
    siteName: "BatidBukid",
    title: "BatidBukid | Connecting Filipino Agriculture",
    description:
      "Connecting Filipino farmers, suppliers, cooperatives, and buyers with market opportunities and agricultural knowledge.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BatidBukid | Connecting Filipino Agriculture",
    description:
      "Connecting Filipino farmers, suppliers, cooperatives, and buyers with market opportunities and agricultural knowledge.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
  },
  ...(GOOGLE_VERIFICATION
    ? {
        verification: {
          google: GOOGLE_VERIFICATION,
        },
      }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "BatidBukid",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      sameAs: [
        "https://www.facebook.com/BatidBukid",
        "https://www.instagram.com/batidbukid/",
        "https://www.linkedin.com/company/Batidbukid/",
      ],
    },
    {
      "@type": "WebSite",
      name: "BatidBukid",
      url: SITE_URL,
      inLanguage: ["en", "tl"],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${righteous.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionBootstrap />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
