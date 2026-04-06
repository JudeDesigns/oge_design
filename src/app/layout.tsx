import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oge Design Makeup",
  description: "Luxurious Makeup Artist Services based in Canada",
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-foreground min-h-screen flex flex-col selection:bg-accent/30">
        <Navbar />
        <div className="flex-1 w-full relative">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
