import { Space_Grotesk, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"]
});

export const metadata = {
  title: "Arts Vault | Sierra Leone's Global Art Marketplace",
  description:
    "Discover and collect authentic Sierra Leonean art. Connecting local artists with global collectors through curated sales and live auctions.",
  keywords: [
    "Sierra Leone art",
    "African art",
    "art marketplace",
    "buy art online",
    "African auction",
    "Sierra Leonean artists",
  ],
  openGraph: {
    title: "Arts Vault | The Digital Curator",
    description:
      "Sierra Leone's premier online art marketplace. Authentic works from verified artists.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${cormorantGaramond.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
