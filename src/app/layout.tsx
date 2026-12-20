import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-display",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixel",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://krishnaraj-dev.vercel.app"),
  title: "Krishnaraj Singh — Software Engineer from India",
  description:
    "Interactive developer portfolio of Krishnaraj Singh — Software Development Engineer, Backend Engineer, and Applied AI builder from India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${pixelify.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var m=document.querySelector('meta[name="color-scheme"]');var s=localStorage.getItem("portfolio-theme");if(s==="dark"||s==="light"){if(m)m.content=s;document.documentElement.dataset.theme=s;document.documentElement.style.colorScheme=s;}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-[family-name:var(--font-display)] selection:bg-[#ffd84d]/60 selection:text-[#14140f]">
        {children}
      </body>
    </html>
  );
}
