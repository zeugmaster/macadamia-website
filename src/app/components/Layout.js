import Navigation from './Navigation';

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navigation />

      <main className="flex-1 pt-16">{children}</main>

      <footer className="border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-lg sf-expanded tracking-tighter text-white">
              MACADAMIA
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-[10px] tracking-[0.2em] uppercase font-medium text-gray-500">
              <a href="/" className="hover:text-white transition-colors">
                Home
              </a>
              <a href="/faq" className="hover:text-white transition-colors">
                FAQ
              </a>
              <a href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="/support" className="hover:text-white transition-colors">
                Support
              </a>
              <a
                href="https://t.me/macadamiawallet"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Telegram
              </a>
              <a
                href="https://github.com/zeugmaster/macadamia"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
            </div>

            <div className="text-[10px] tracking-[0.2em] uppercase text-gray-600">
              Secured by Cashu
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
