import type { Metadata } from "next";
import { Bricolage_Grotesque, Caveat } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-main",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RajSchoolSuperMentor · CBSE",
  description: "RajSchoolSuperMentor helps you understand CBSE lessons, chapter by chapter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${caveat.variable} antialiased`}>
        <div className="app-shell">
          <Nav />
          <div className="app-main">{children}</div>
        </div>
      </body>
    </html>
  );
}
