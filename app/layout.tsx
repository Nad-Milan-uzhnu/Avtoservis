import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "../contexts/FavoritesContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AvtoServis by Fedorovich",
    template: "%s | AvtoServis",
  },
  description:
    "Професійний автосервіс. Діагностика, ремонт двигуна, заміна масла та інші послуги.",
  keywords: ["автосервіс", "ремонт авто", "діагностика авто", "СТО"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body
  className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen bg-gray-100 text-gray-900`}
>
  <FavoritesProvider>
    <Header />
    <main className="flex-1">{children}</main>
    <Footer />
  </FavoritesProvider>
</body>
    </html>
  );
}