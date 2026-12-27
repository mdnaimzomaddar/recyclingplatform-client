import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import Toasts from "@/components/Toasts"

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata = { title: "EcoCollect", description: "Smart waste collection and recycling" };
export const dynamic = "force-dynamic";
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="eco" className={`${head.variable} ${body.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatBot />
        <Toasts />
      </body>
    </html>
  );
}