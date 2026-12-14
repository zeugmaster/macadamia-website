import Link from "next/link";
import Navigation, { appStore, Brand, github } from "./Navigation";

export default function Layout({ children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <Brand />
          <nav aria-label="Footer">
            <Link href="/faq">FAQ</Link>
            <Link href="/support">Support</Link>
            <Link href="/privacy">Privacy</Link>
            <a href={appStore}>App Store</a>
            <a href="https://t.me/macadamiawallet">Telegram</a>
            <a href={github}>GitHub</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
