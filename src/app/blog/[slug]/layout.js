import {Plus_Jakarta_Sans } from "next/font/google";
import "../../../app/globals.css";
import Footer from "@/components/footer/Footer";
import NavbarOne from "@/components/navbar/navbar/NavbarOne";
import BannerFour from "@/components/heroes/BannerFour";


// navbar font 
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta', 
  weight: ['400', '500', '600', '700', '800']
});
export const metadata = {
  title: "NESTORA",
  description: "Find Your Dream Home Today",
};

export default function RootLayout({ children }) {
  return (
    <>
      <header>
        <NavbarOne />
      </header>

      <main>
        <BannerFour/>
        {children}
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}
