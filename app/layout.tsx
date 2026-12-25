import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sourceSerif = localFont({
  src: "./fonts/source-serif-4-latin-wght-normal.woff2",
  variable: "--font-serif",
  weight: "200 900",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fdfcfa",
  colorScheme: "only light",
};

export const metadata: Metadata = {
  title: "Shubhranshu Sudeepta Panda",
  description:
    "Computer Science graduate from VIT-AP University working in Java and Spring Boot. Projects, résumé and contact links.",
  authors: [
    { name: "Shubhranshu Sudeepta Panda", url: "https://shubhranshupanda.dev" },
  ],
  creator: "Shubhranshu Sudeepta Panda",
  publisher: "Shubhranshu Sudeepta Panda",
  metadataBase: new URL("https://shubhranshupanda.dev"),
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Shubhranshu Sudeepta Panda",
    description:
      "Computer Science graduate from VIT-AP University working in Java and Spring Boot.",
    url: "https://shubhranshupanda.dev",
    siteName: "Shubhranshu Panda",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shubhranshu Sudeepta Panda",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhranshu Sudeepta Panda",
    description:
      "Computer Science graduate from VIT-AP University working in Java and Spring Boot.",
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
      <body className={sourceSerif.variable}>{children}</body>
    </html>
  );
}
