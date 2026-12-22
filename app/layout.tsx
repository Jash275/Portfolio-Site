import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import { gitlabmono } from "@/styles/fonts/font";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Art from "@/components/art/Art";
import { ICON } from "@/lib/art";

const display = Baloo_2({ weight: "700", subsets: ["latin"], display: "swap", variable: "--font-display" });
const sans = Mukta({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--font-sans" });

const description = "Jash Jivani is an IT undergraduate at DJSCE, Mumbai, working on audit analytics, data pipelines and generative AI.";

export const metadata: Metadata = {
  title: "Jash Jivani | Audit analytics and data",
  metadataBase: new URL("https://jashjivani.dev"),
  description,
  openGraph: {
    title: "Jash Jivani | Audit analytics and data",
    url: "https://jashjivani.dev",
    siteName: "jashjivani.dev",
    locale: "en-US",
    type: "website",
    description,
    images: "/opengraph-image.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jash Jivani | Audit analytics and data",
    description,
    images: ["/opengraph-image.png"],
  },
  alternates: {
    canonical: "https://jashjivani.dev",
  },
  icons: { icon: [{ url: "/favicon.ico?v=4", type: "image/x-icon" }, { url: "/icon.svg?v=4", type: "image/svg+xml" }, { url: "/icon-192.png?v=4", type: "image/png", sizes: "192x192" }, { url: "/icon-512.png?v=4", type: "image/png", sizes: "512x512" }, { url: "/maskable-icon-512.png?v=4", type: "image/png", sizes: "512x512" }], apple: "/apple-touch-icon.png?v=4" },
  manifest: "/site.webmanifest?v=4",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#23111d" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${gitlabmono.variable}`}>
      <body>
        <a href="#content" className="skip-link btn primary">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Person", name: "Jash Jivani", url: "https://jashjivani.dev", image: "https://jashjivani.dev/opengraph-image.png", sameAs: ["https://github.com/Jash275", "https://www.linkedin.com/in/jash-jivani-b7b3432b0/"] },
          { "@context": "https://schema.org", "@type": "WebSite", name: "Jash Jivani", url: "https://jashjivani.dev" }
        ]) }} />
        <Navbar logo={<Art svg={ICON} />} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
