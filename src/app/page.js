import Image from "next/image";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { appStore, Arrow } from "./components/Navigation";
import DotWave from "./components/DotWave";
import WalletPreview from "./components/WalletPreview";

function Download() {
  return (
    <div className="download">
      <a href={appStore}>
        <Image src="/app-store.svg" alt="Download on the App Store" width={168} height={56} />
      </a>
      <button type="button" popoverTarget="download-qr" aria-label="Show App Store QR code" title="Scan to download">
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M14 14h2v3h-2v4m7-7v2m-3 5h3v-2" />
        </svg>
      </button>
      <div id="download-qr" popover="auto">
        <button type="button" popoverTarget="download-qr" popoverTargetAction="hide" aria-label="Close QR code">×</button>
        <QRCodeSVG value={appStore} size={205} title="macadamia on the App Store" />
        <p>Scan with your iPhone to open the App Store.</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section id="hero" aria-labelledby="headline">
        <DotWave />
        <div className="wrap hero-content">
          <div className="intro">
            <h1 id="headline">Digital cash<br />for iPhone.</h1>
            <p>An open-source wallet for sending and receiving bitcoin with Cashu and Lightning.</p>
            <Download />
          </div>
          <WalletPreview />
        </div>
      </section>

      <section id="features" className="wrap" aria-labelledby="how">
        <h2 id="how">How it works</h2>
        <div className="features-intro">
          <p>macadamia uses Cashu, an open protocol for digital cash. Your iPhone stores the cash as tokens.</p>
          <a className="text-link" href="https://cashu.space">About Cashu <Arrow /></a>
        </div>
        <div className="feature">
          <h3>Choose a mint</h3>
          <p>A mint holds bitcoin and issues ecash in return. Choose a mint you trust to redeem your tokens. You can split your balance across several mints.</p>
        </div>
        <div className="feature">
          <h3>Send and receive</h3>
          <p>Share ecash in Messages, scan a QR code or pay a Lightning invoice. The other person can use a different wallet.</p>
        </div>
        <div className="feature">
          <h3>What stays private?</h3>
          <p>Cashu uses blind signatures. They let a mint check a token without linking it to the withdrawal that created it.</p>
          <Link className="text-link" href="/faq">Read the FAQ <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
