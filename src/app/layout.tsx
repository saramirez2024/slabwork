import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import StickyNav from "@/components/navigation/sticky-nav";
import Footer from "@/components/footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SlabWork | Professional Websites for Houston Tradesmen",
  description:
    "Professional websites for handymen, painters, landscapers, and contractors in Houston. No templates. No fluff. Get calls.",
  keywords:
    "website Houston, trades website, contractor website, handyman website",
  openGraph: {
    title: "SlabWork | Professional Websites for Houston Tradesmen",
    description:
      "Professional websites for handymen, painters, landscapers, and contractors in Houston. No templates. No fluff. Get calls.",
    url: "https://[DOMAIN]",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "SlabWork",
              description: "Professional websites for Houston tradesmen",
              areaServed: "Houston, Texas",
              serviceType: "Website Design",
              telephone: "[SAM_PHONE_NUMBER]",
              url: "https://[DOMAIN]",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-dark text-white font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-orange-accent focus:text-dark focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to main content
        </a>
        <StickyNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
