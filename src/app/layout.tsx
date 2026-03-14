import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Irvin Contreras",
  description:
    "Portafolio profesional de Irvin Giovanni Contreras García. Más de 8 años de experiencia como Desarrollador Frontend especializado en React, Next.js y TypeScript.",
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Web Development",
  ],
  authors: [{ name: "Irvin Giovanni Contreras García" }],
  openGraph: {
    title: "Irvin Contreras - Sr Frontend Developer",
    description: "Portafolio profesional de Irvin Giovanni Contreras García",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <div className="min-h-screen w-full relative">
          <div
            className="fixed inset-0 z-0"
            style={{
              backgroundColor: '#0a0a0a',
              backgroundImage: `
                radial-gradient(circle at 25% 25%, #222222 0.5px, transparent 1px),
                radial-gradient(circle at 75% 75%, #111111 0.5px, transparent 1px)
              `,
              backgroundSize: '10px 10px',
              imageRendering: 'pixelated',
            }}
          />
          {children}
          <Analytics />
          <SpeedInsights />
        </div>
      </body>
    </html>
  );
}
