import localFont from "next/font/local";
import Layout from "./components/Layout";
import "./globals.css";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  weight: "100 900",
  variable: "--mono",
});

export const metadata = {
  icons: { apple: "/macadamia.png" },
  title: { default: "macadamia Wallet", template: "%s · macadamia Wallet" },
  description: "An open-source Cashu wallet for iPhone. Send and receive bitcoin as ecash or over Lightning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.className} ${mono.variable}`}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
