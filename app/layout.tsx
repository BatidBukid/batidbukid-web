import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Righteous } from "next/font/google";
import { LanguageProvider } from "./components/LanguageProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const righteous = Righteous({
  variable: "--font-righteous",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "BatidBukid | Connecting Filipino Agriculture",
  description: "Connecting Filipino farmers, suppliers, cooperatives, and buyers with market opportunities and agricultural knowledge.",
  icons: "/icon.svg",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${righteous.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
