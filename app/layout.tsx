import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfcff" },
    { media: "(prefers-color-scheme: dark)", color: "#111a31" },
  ],
};

export const metadata: Metadata = {
  title: "Shubhranshu Sudeepta Panda — Java Backend Developer",
  description:
    "Java backend developer and Computer Science graduate from VIT–AP. Explore Shubhranshu Panda’s planned projects, Spring Boot skills, and approach to thoughtful software.",
  authors: [
    { name: "Shubhranshu Sudeepta Panda", url: "https://shubhranshupanda.dev" },
  ],
  creator: "Shubhranshu Sudeepta Panda",
  publisher: "Shubhranshu Sudeepta Panda",
  metadataBase: new URL("https://shubhranshupanda.dev"),
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Shubhranshu Panda — Java Backend Developer",
    description:
      "Java Backend Developer · Spring Boot · REST APIs · Planned projects and technical foundations.",
    url: "https://shubhranshupanda.dev",
    siteName: "Shubhranshu Panda",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shubhranshu Panda — Java Backend Developer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhranshu Panda — Java Backend Developer",
    description: "Java · Spring Boot · REST APIs",
    images: ["/og.png"],
  },
  other: {
    copyright: "© 2026 Shubhranshu Sudeepta Panda. All rights reserved.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={archivo.variable}>{children}</body>
    </html>
  );
}
