import { Roboto } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "Kenya AI Skilling Alliance",
  description: "Building Kenya's AI Talent Force",
};

// const inter = Inter({ subsets: ["latin"] });
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <body className={`${inter.className} antialiased `}>{children}</body> */}
      <body className={`${roboto.className} antialiased`}>{children}</body>
    </html>
  );
}
