import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { gitlabmono } from "@/styles/fonts/font";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sans = Familjen_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const description = "Portfolio of Jash Jivani, an Information Technology undergraduate at DJSCE, Mumbai, working across audit analytics, Generative AI and full-stack development.";

export const metadata: Metadata = {
  title: "Jash Jivani | About",
  metadataBase: new URL("https://jashjivani.dev"),
  description,
  openGraph: {
    title: "Jash Jivani | About",
    url: "https://jashjivani.dev",
    siteName: "jashjivani.dev",
    locale: "en-US",
    type: "website",
    description,
    images: "/opengraph-image.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jash Jivani | About",
    description,
    images: ["/opengraph-image.png"],
  },
  alternates: {
    canonical: "https://jashjivani.dev",
  },
  icons: { icon: [{ url: "/favicon.ico?v=2", type: "image/x-icon" }, { url: "/icon.svg?v=2", type: "image/svg+xml" }, { url: "/icon-192.png?v=2", type: "image/png", sizes: "192x192" }, { url: "/icon-512.png?v=2", type: "image/png", sizes: "512x512" }, { url: "/maskable-icon-512.png?v=2", type: "image/png", sizes: "512x512" }], apple: "/apple-touch-icon.png?v=2" },
  manifest: "/site.webmanifest?v=2",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#10271e" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${gitlabmono.variable}`}>
      <body className="bg-ground font-sans text-body text-ink">
        <a href="#content" className="skip-link btn btn-primary">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { "@context": "https://schema.org", "@type": "Person", name: "Jash Jivani", url: "https://jashjivani.dev", image: "https://jashjivani.dev/opengraph-image.png", sameAs: ["https://github.com/Jash275", "https://www.linkedin.com/in/jash-jivani-b7b3432b0/"] },
          { "@context": "https://schema.org", "@type": "WebSite", name: "Jash Jivani", url: "https://jashjivani.dev" }
        ]) }} />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
