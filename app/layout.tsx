import type { Metadata } from "next";
import { Caveat, Outfit, Source_Sans_3 } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const source = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RajSchoolSuperMentor · CBSE Science",
  description: "RajSchoolSuperMentor helps you understand CBSE Science, chapter by chapter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${source.variable} ${caveat.variable} antialiased`}>
        <div className="app-shell">
          <Nav />
          <div className="app-main">{children}</div>
        </div>
      </body>
    </html>
  );
}
