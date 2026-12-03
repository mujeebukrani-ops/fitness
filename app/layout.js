import { Montserrat, Kaushan_Script } from "next/font/google";
import "./globals.css";

const sans = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-sans" });
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata = {
  title: "Daily Pulse Fitness | Train Harder. Live Healthier.",
  description: "Expert guidance, modern facilities and personalized workout plans.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
