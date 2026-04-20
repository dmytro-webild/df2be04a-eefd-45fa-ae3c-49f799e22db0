import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";



export const metadata: Metadata = {
  title: 'Nuova Luce s.r.l. | Lampade e Design a Roma',
  description: 'Nuova Luce s.r.l., in Via di Porta Castello 30/31 a Roma. Lampade di design e oggetti per illuminare ogni ambiente con eleganza italiana.',
  openGraph: {
    "title": "Nuova Luce s.r.l.",
    "description": "Illuminazione di design a Roma.",
    "siteName": "Nuova Luce s.r.l."
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
