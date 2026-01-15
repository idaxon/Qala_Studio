import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Qala | Indian Artisan Heritage",
  description: "A living digital museum celebrating India's timeless artisan heritage. Discover unique tribal art, handloom textiles, and indigenous craftsmanship from across India.",
  keywords: ["Indian art", "tribal art", "Madhubani", "Warli", "Pattachitra", "handloom", "artisan", "heritage"],
  openGraph: {
    title: "Qala | Indian Artisan Heritage",
    description: "A living digital museum celebrating India's timeless artisan heritage.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfairDisplay.variable} ${inter.variable}`}>
        <Header />
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
