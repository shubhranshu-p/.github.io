import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#151815",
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
    title: "Shubhranshu Panda — Thoughtful code. Dependable systems.",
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
    description: "Thoughtful code. Dependable systems.",
    images: ["/og.png"],
  },
  other: {
    copyright: "© 2026 Shubhranshu Sudeepta Panda. All rights reserved.",
  },
};

const themeScript = `(function(){var t='dark';try{var s=localStorage.getItem('theme');if(s==='light'||s==='dark')t=s;}catch(e){}document.documentElement.dataset.theme=t;})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${archivo.variable} ${serif.variable}`}>
        {children}
      </body>
    </html>
  );
}
