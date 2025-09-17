'use client'
import { useRouter, usePathname } from 'next/navigation'
import type { Metadata } from "next";
import { Inter, Poppins, Montserrat } from "next/font/google";
import "@/public/styles/main.scss";

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../utils/firebaseConfig';
import { useEffect } from 'react';

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--inter",

});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--poppins",

});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--mont",

});

// export const metadata: Metadata = {
//   title: "Blueberries | Data and Insights Center",
//   description: "NABC AI Chat Bot",
//   keywords: [
//     "Artificial",
//     "Ai",
//     "Blueberries",
//     "NABC",

//   ],
//   authors: [
//     {
//       name: "NABC",
//       url: "https://ushbc.blueberry.org/all-resources/data-and-insights-center/",
//     },
//   ],
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter()
  const pathName = usePathname()

  useEffect(() => {    
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        if(pathName !== '/sign-up' && pathName !== '/sign-in' && pathName !== '/home')
        // router.push('/sign-up')
        window.location.href = "/sign-up";
      // }

      }
    });
  }, [router, pathName])


  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} ${montserrat.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
