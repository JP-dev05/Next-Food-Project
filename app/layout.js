import MainHeader from "@/components/main-header/main-header";
import "./globals.css";
import AuthProvider from "@/components/provider/auth-provider";
import { Noto_Serif_JP, Manrope } from "next/font/google";

const headingFont = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-heading",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: "NextLevel Food",
  description: "Delicious meals, shared by a food-loving community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <AuthProvider>
          <MainHeader></MainHeader>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
