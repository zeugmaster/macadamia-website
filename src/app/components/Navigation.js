import Image from "next/image";
import Link from "next/link";

export const github = "https://github.com/zeugmaster/macadamia";
export const appStore = "https://apps.apple.com/us/app/macadamia-wallet/id6738696700";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="macadamia home">
      <Image src="/macadamia.png" width={42} height={42} alt="" unoptimized />
      macadamia
    </Link>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

export default function Navigation() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand />
        <nav aria-label="Main">
          <Link className="how-link" href="/#features">How it works</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/support">Support</Link>
          <a className="github-link" href={github} aria-label="GitHub">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.695-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.92 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span>GitHub</span>
            <Arrow />
          </a>
        </nav>
      </div>
    </header>
  );
}
