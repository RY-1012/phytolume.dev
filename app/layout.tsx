import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Phytolume.dev - Living AI Portfolio",
  description: "An immersive 3D ecosystem portfolio showcasing AI/ML expertise through an interactive biome",
  keywords: ["portfolio", "AI", "ML", "3D", "React Three Fiber", "Next.js", "interactive"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
