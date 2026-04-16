import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav h-16">
      <div className="flex justify-between items-center h-full px-6 md:px-8 max-w-7xl mx-auto">
        <Link href="/" className="text-xl sf-expanded tracking-tighter text-white">
          MACADAMIA
        </Link>

        <div className="hidden md:flex gap-8 text-[11px] tracking-[0.2em] uppercase font-medium text-gray-400">
          <Link href="/#features" className="hover:text-white transition-colors">
            Features
          </Link>
          <Link href="/faq" className="hover:text-white transition-colors">
            FAQ
          </Link>
          <a
            href="https://github.com/zeugmaster/macadamia"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>

        <a
          href="https://apps.apple.com/us/app/macadamia-wallet/id6738696700"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-black px-5 py-1.5 text-xs font-bold tracking-wider hover:opacity-80 transition-all"
        >
          DOWNLOAD
        </a>
      </div>
    </nav>
  );
}
