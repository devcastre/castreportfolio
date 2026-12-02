import type { Metadata } from "next";
import "./globals.css";
import { monad, poppins } from "@/config/fonts/fonts";

export const metadata: Metadata = {
  title: "Castre",
  description: "Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${monad.variable} ${poppins.variable} h-full antialiased`}>

      <body className="min-h-full flex flex-col">{children}</body>

    </html>
  );
}
