import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Facile",
  description: "Personalized Skincare Solutions for Radiant Skin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="bg-[#ebe6da] flex justify-center mx-auto p-2 text-[#fe3402]  sm:text-lg  text-center items-center gap-2">
            <h1 className="bg-[#fffffc] py-1 px-2 rounded-full hidden sm:block ">Full Sale</h1>
            <p className=" "> Save up to $100 off your First Month on Select Programs! </p>
        </div>
      <Header />
        {children}
      </body>
    </html>
  );
}
