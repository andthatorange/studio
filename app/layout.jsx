import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import ClickFeedback from "@/components/ClickFeedback";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: `${site.name} | Web design studio`,
  description: site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body id="page-top" className="relative overflow-x-clip">
        <ClickFeedback />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}



