import type { Metadata, Viewport } from "next";
import { Archivo, Big_Shoulders, Courier_Prime, Gloock } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800", "900"],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});

const serif = Gloock({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const body = Archivo({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bill = Courier_Prime({
  variable: "--font-bill",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Huurbaken",
  description: "We buy rented homes and buildings directly from owners.",
  icons: {
    icon: "/brand/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#B9B4AA",
};

// Adds the `motion` class before first paint so motion-only layers (the
// listing poster that gets ripped away) never flash, and never hide content
// when JavaScript or motion is unavailable.
const motionScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion')}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      suppressHydrationWarning
      className={`${display.variable} ${serif.variable} ${body.variable} ${bill.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
