import { Inter } from "next/font/google";

import "./globals.css";

import { ReactNode } from "react";
import Footer from "@/components/footer/Footer";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: " My Recipe Book",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={inter.className}>
      <body className="min-h-screen flex flex-col relative">
        <main className="flex-1 pb-16">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
