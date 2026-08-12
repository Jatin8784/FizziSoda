import localFont from "next/font/local";

import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";

import "./app.css";
import Header from "@/components/Header";
import ViewCanvas from "@/components/ViewCanvas";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";

import type { Metadata } from "next";

const alpino = localFont({
  src: "../../public/fonts/Alpino-Variable.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-alpino",
});

export const metadata: Metadata = {
  title: "Fizzi — Soda Perfected | 3D Craft Soda Experience",
  description:
    "Experience Fizzi soda reinvented with 100% natural organic juice, 9g prebiotic plant fiber, and zero artificial ingredients. Interactive 3D craft beverage showcase.",
  openGraph: {
    title: "Fizzi — Soda Perfected",
    description:
      "Interactive 3D Craft Beverage Showcase built with Next.js, Three.js, React Three Fiber, and GSAP.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={alpino.variable}>
      <body className="overflow-x-hidden bg-yellow-300">
        <CustomCursor />
        <Preloader />
        <SmoothScroll>
          <Header />
          <main>
            {children}
            <ViewCanvas />
          </main>
          <Footer />
        </SmoothScroll>
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
