import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata = {
  title: { default: "Scorch | Fire-Grilled Burgers & Shakes", template: "%s | Scorch" },
  description: "Fire-grilled burgers, crispy chicken and hand-spun shakes. Order for pickup or delivery.",
};

export const viewport = { themeColor: "#1a1814" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth" className={`${inter.variable} ${bebas.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
