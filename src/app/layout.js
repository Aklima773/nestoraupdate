import {Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer/Footer";
<<<<<<< HEAD
import NavbarOne from "@/components/navbar/navbar/NavbarOne";
=======
import NavbarOne from "@/components/navbar/navbarOne/NavbarOne";


>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c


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
    <html lang="en">
      <body
        className={`${jakarta.variable}  antialiased`}
      >
<<<<<<< HEAD
 

        <main className="">
            {children}
        </main>

 
=======

        <header className="py-1 md:w-full mx-auto">
          
      <NavbarOne></NavbarOne>
        </header>

        <main className="w-full mx-auto min-h-[calc(100vh-302px)]">
            {children}
        </main>

        <footer>
<Footer></Footer>
        </footer>
       
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
      </body>
    </html>
  );
}
