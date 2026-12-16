import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "@/styles/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Master Desing | Front-end Developer & Diseño Web",
  description:
    "Master Desing / ZR DESING: Front-end Developer especializado en diseño web moderno, tiendas online, UI/UX y experiencias digitales en Lima.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es" className={poppins.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
