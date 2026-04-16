import Image from "next/image";
import Navigation from "./components/Navigation";

const FEATURES = [
  {
    icon: "shield_lock",
    title: "Blind Signatures",
    body: "Cryptographic privacy by default. Mints sign tokens without knowing value or destination.",
  },
  {
    icon: "bolt",
    title: "Instant & Secure",
    body: "Lightning-fast transactions that settle instantly. Physical cash speed, digital scale.",
  },
  {
    icon: "code",
    title: "Open Source",
    body: "Verified security on GitHub. Built in public with no hidden backdoors or tracking.",
  },
  {
    icon: "payments",
    title: "Bearer Tokens",
    body: "Ecash is a digital bearer instrument. Whoever holds the token holds the value — no accounts, no KYC, no tracking.",
  },
];

const SCREENS = [
  { src: "/screenshots/wallet-home.png", alt: "macadamia wallet home screen with balance and transaction history" },
  { src: "/screenshots/payment-request.png", alt: "Payment request across multiple mints" },
  { src: "/screenshots/mints.png", alt: "Mints management screen" },
  { src: "/screenshots/distribute.png", alt: "Distribute funds across mints" },
];

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Navigation />

      <main>
        {/* HERO */}
        <section
          id="hero"
          className="relative min-h-screen flex flex-col justify-center items-center hero-glow px-6"
        >
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="sf-expanded text-6xl sm:text-7xl md:text-9xl mb-6 leading-[0.95]">
              Digital Cash<span className="text-white">.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Privacy-focused ecash on the Cashu protocol.
              <br className="hidden md:block" />
              Digital payments should be as natural as handing over cash in person.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a
                href="https://apps.apple.com/us/app/macadamia-wallet/id6738696700"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black px-10 py-4 font-bold hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.94 5.19A4.38 4.38 0 0 0 16 2.5a4.38 4.38 0 0 0-2.91 1.5 4.09 4.09 0 0 0-1.03 2.64 3.67 3.67 0 0 0 2.88-1.45zm2.52 7.44a4.51 4.51 0 0 1 2.16-3.81 4.66 4.66 0 0 0-3.66-2c-1.56-.16-3.04.91-3.83.91-.79 0-2-.89-3.3-.86-1.7.02-3.26.98-4.13 2.5-1.77 3.04-.45 7.55 1.26 10.01.84 1.21 1.84 2.58 3.15 2.53 1.26-.05 1.74-.82 3.26-.82 1.52 0 1.95.82 3.28.79 1.35-.02 2.21-1.23 3.04-2.44.96-1.4 1.35-2.75 1.37-2.82-.03-.01-2.63-1.01-2.65-4-.02-2.5 2.04-3.7 2.14-3.76z" />
                </svg>
                Download for iOS
              </a>
              <a
                href="https://github.com/zeugmaster/macadamia"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-white px-10 py-4 font-bold hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-3"
              >
                View on GitHub
              </a>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
            <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
            <span className="material-symbols-outlined animate-bounce-slow text-xl">
              keyboard_double_arrow_down
            </span>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="min-h-screen flex flex-col justify-center bg-black px-6 py-24">
          <div className="max-w-5xl mx-auto w-full">
            <div className="border-l border-white/20 pl-6 md:pl-10">
              <span className="eyebrow block mb-4">The Problem</span>
              <h2 className="sf-expanded text-5xl md:text-7xl mb-8 leading-tight">
                Surveillance is
                <br />
                <span className="text-gray-500">the default.</span>
              </h2>
              <p className="text-gray-400 text-xl md:text-2xl max-w-2xl font-light leading-relaxed">
                Financial transactions are the ultimate window into your private life.
                Centralized systems track, log, and monetize every movement of your capital.
              </p>
            </div>
          </div>
        </section>

        {/* SOLUTION */}
        <section className="min-h-screen flex flex-col justify-center bg-black px-6 py-24">
          <div className="max-w-5xl mx-auto w-full text-right">
            <div className="border-r border-white/20 pr-6 md:pr-10">
              <span className="eyebrow block mb-4">The Solution</span>
              <h2 className="sf-expanded text-5xl md:text-7xl mb-8 leading-tight">
                Native Privacy
                <br />
                <span className="text-gray-500">by Design.</span>
              </h2>
              <p className="text-gray-400 text-xl md:text-2xl max-w-2xl ml-auto font-light leading-relaxed">
                Macadamia is the first fully native iOS wallet for Cashu. We leverage blind
                signatures to provide an experience that feels like using physical cash.
              </p>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="min-h-screen flex flex-col justify-center bg-black px-6 py-24">
          <div className="max-w-7xl mx-auto w-full">
            <div className="mb-16">
              <span className="eyebrow block mb-4">Architecture</span>
              <h2 className="sf-expanded text-4xl md:text-6xl">Built for Sovereignty.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="section-border p-8 bg-white/5 hover:bg-white/[0.08] transition-colors"
                >
                  <span className="material-symbols-outlined text-3xl mb-6 text-white/50 block">
                    {feature.icon}
                  </span>
                  <h3 className="sf-expanded text-lg mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SHOWCASE */}
        <section className="min-h-screen flex flex-col justify-center bg-black px-6 py-24">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-16">
              <span className="eyebrow block mb-4">Product</span>
              <h2 className="sf-expanded text-4xl md:text-5xl mb-4">
                Experience Digital Cash.
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                A native interface designed for the next generation of financial tools.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
              {SCREENS.map((screen, i) => (
                <div
                  key={screen.src}
                  className={i % 2 === 1 ? "lg:mt-12" : ""}
                >
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={1080}
                    height={1920}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="w-full h-auto"
                    priority={i < 2}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROTOCOL */}
        <section className="min-h-screen flex flex-col justify-center bg-black px-6 py-24">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              <div>
                <span className="eyebrow block mb-6">Protocol</span>
                <h2 className="sf-expanded text-5xl md:text-7xl mb-8">Cashu.</h2>
                <p className="text-gray-400 text-xl leading-relaxed mb-8">
                  The open-source ecash protocol for the Lightning Network. Simple, fast,
                  and cryptographically private.
                </p>
                <a
                  href="https://cashu.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-gray-400 hover:text-white transition-colors"
                >
                  Learn more
                  <span className="material-symbols-outlined text-base">arrow_outward</span>
                </a>
              </div>
              <div className="grid gap-6">
                <div className="section-border p-8 bg-white/5">
                  <h3 className="sf-expanded text-xl mb-4">Online Payments</h3>
                  <p className="text-gray-400">
                    Pay invoices instantly across the web without revealing your identity
                    or wallet balance.
                  </p>
                </div>
                <div className="section-border p-8 bg-white/5">
                  <h3 className="sf-expanded text-xl mb-4">Everyday Transactions</h3>
                  <p className="text-gray-400">
                    Send cash to friends via QR codes. Macadamia makes ecash feel as
                    tangible as paper bills.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white text-black px-6 pt-24 pb-40 relative">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="sf-expanded text-5xl sm:text-6xl md:text-8xl mb-12 tracking-tight leading-[0.95]">
              Take back your
              <br />
              financial privacy.
            </h2>
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center items-center">
              <a
                href="https://apps.apple.com/us/app/macadamia-wallet/id6738696700"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white px-10 md:px-12 py-4 md:py-5 font-bold text-lg md:text-xl hover:opacity-90 transition-opacity inline-flex items-center gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.94 5.19A4.38 4.38 0 0 0 16 2.5a4.38 4.38 0 0 0-2.91 1.5 4.09 4.09 0 0 0-1.03 2.64 3.67 3.67 0 0 0 2.88-1.45zm2.52 7.44a4.51 4.51 0 0 1 2.16-3.81 4.66 4.66 0 0 0-3.66-2c-1.56-.16-3.04.91-3.83.91-.79 0-2-.89-3.3-.86-1.7.02-3.26.98-4.13 2.5-1.77 3.04-.45 7.55 1.26 10.01.84 1.21 1.84 2.58 3.15 2.53 1.26-.05 1.74-.82 3.26-.82 1.52 0 1.95.82 3.28.79 1.35-.02 2.21-1.23 3.04-2.44.96-1.4 1.35-2.75 1.37-2.82-.03-.01-2.63-1.01-2.65-4-.02-2.5 2.04-3.7 2.14-3.76z" />
                </svg>
                App Store
              </a>
              <a
                href="https://github.com/zeugmaster/macadamia"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-black text-black px-10 md:px-12 py-4 md:py-5 font-bold text-lg md:text-xl hover:bg-black hover:text-white transition-colors inline-flex items-center gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>

          <footer className="absolute bottom-0 left-0 right-0 py-6 border-t border-black/5 bg-white/80 backdrop-blur">
            <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-8 max-w-7xl mx-auto gap-4">
              <div className="text-sm sf-expanded tracking-tighter text-black">MACADAMIA</div>
              <div className="flex flex-wrap justify-center gap-6">
                <a
                  href="/privacy"
                  className="text-[10px] tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors"
                >
                  Privacy
                </a>
                <a
                  href="/faq"
                  className="text-[10px] tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors"
                >
                  FAQ
                </a>
                <a
                  href="/support"
                  className="text-[10px] tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors"
                >
                  Support
                </a>
                <a
                  href="https://github.com/zeugmaster/macadamia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors"
                >
                  GitHub
                </a>
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-gray-400">
                © {new Date().getFullYear()} MACADAMIA · Secured by Cashu
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
