import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pulpas Nativos | 100% Natural - Del Campo a Tu Vaso",
  description:
    "Pulpas de fruta 100% naturales de Colombia. Sin conservantes, sin aditivos. Arazá, Borojó, Copoazú, Frutos Rojos, Mora y más. Envío a todo Colombia.",
  keywords:
    "pulpas naturales, pulpa de fruta, nativos, pulpas colombia, fruta natural, sin conservantes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
