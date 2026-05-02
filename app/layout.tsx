import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Graphix World | Premium Signage & Branding Solutions in Ranchi",
  description: "Transform your brand with Ranchi's leading signage and branding experts. 15+ years of excellence in LED signage, 3D letters, and corporate branding.",
};

import FloatingButtons from "@/components/chatbot/FloatingButtons";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.variable} font-inter min-h-full flex flex-col antialiased`}>
        {children}
        <FloatingButtons />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Graphix World",
              "image": "https://graphixworld.in/logo.png",
              "description": "Premium signage and branding solutions in Ranchi, Jharkhand.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Main Road",
                "addressLocality": "Ranchi",
                "addressRegion": "Jharkhand",
                "postalCode": "834001",
                "addressCountry": "IN"
              },
              "telephone": "+919123456789",
              "url": "https://graphixworld.in",
              "priceRange": "₹₹",
              "areaServed": ["Ranchi", "Jharkhand"]
            }),
          }}
        />
      </body>
    </html>
  );
}
