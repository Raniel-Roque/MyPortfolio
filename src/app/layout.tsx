import type { Metadata } from "next";
import localFont from "next/font/local";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Reveals from "./components/Reveals";
import "./globals.css";

const instrumentSans = localFont({
  src: "./fonts/InstrumentSans.woff2",
  variable: "--font-instrument-sans",
  weight: "400 700",
});

export const metadata: Metadata = {
  title: {
    default: "Raniel Roque | Full-stack developer",
    template: "%s | Raniel Roque",
  },
  description:
    "Raniel Roque is an IT and full-stack developer in Tarlac, Philippines, building web applications with Laravel, React and Next.js.",
};

// Runs before first paint: a saved light theme does not flash dark, and reveals only hide content when scripts work.
const themeScript = `document.documentElement.classList.add('js');try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${instrumentSans.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-page"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main" className="pt-20">
          {children}
        </main>
        <Footer />
        <Reveals />
      </body>
    </html>
  );
}
