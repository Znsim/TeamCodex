import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TeamMatching CLAW",
  description: "Hackathon team matching MVP based on the Stitch prototype."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
