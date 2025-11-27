"use client";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "./SessionProvider";
import HomeSections from "@/components/HomeSection";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionWrapper>
          <Navbar />
          {children}
          <HomeSections></HomeSections>
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
