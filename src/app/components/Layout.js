export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {children}

      {/* Footer Section */}
      <footer className="bg-gray-900 mt-auto">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-gray-300">
            <a 
              href="/" 
              className="hover:text-white transition"
            >
              Home
            </a>
            <a 
              href="https://t.me/macadamiawallet" 
              className="hover:text-white transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Telegram Channel
            </a>
            <a 
              href="/privacy" 
              className="hover:text-white transition"
            >
              Privacy Policy
            </a>
            <a 
              href="/faq" 
              className="hover:text-white transition"
            >
              FAQs
            </a>
            <a 
              href="/support" 
              className="hover:text-white transition"
            >
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}  