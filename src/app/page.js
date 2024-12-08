import Image from "next/image";

// Mark as server component to avoid hydration issues
export default async function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45``deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          macadamia Wallet for iOS
        </h1>
        <p className="text-2xl text-gray-200 max-w-2xl mb-12">
          The first native iOS wallet for the <a href="https://cashu.space" className="text-white hover:text-gray-300 underline decoration-2 underline-offset-2">cashu</a> ecash protocol.
        </p>
        <div className="flex gap-4">
          <a
            href="#"
            className="px-8 py-3 bg-gray-800 text-white text-lg font-medium rounded-lg hover:bg-gray-700 transition"
          >
            Get Started
          </a>
          <a
            href="https://github.com"
            className="px-8 py-3 bg-gray-800 text-white text-lg font-medium rounded-lg hover:bg-gray-700 transition flex items-center gap-2"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        {/* Feature 1 */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-20">
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/screen_1.png"
              alt="Feature 1"
              width={400}
              height={400}
              className="rounded-lg shadow-lg"
              priority
            />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl font-bold text-white mb-4">
              Powerful Feature One
            </h2>
            <p className="text-xl text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </p>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-20">
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/screen_2.png"
              alt="Feature 2"
              width={400}
              height={400}
              className="rounded-lg shadow-lg"
              priority
            />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl font-bold text-white mb-4">
              Amazing Feature Two
            </h2>
            <p className="text-xl text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/screen_3.png"
              alt="Feature 3"
              width={400}
              height={400}
              className="rounded-lg shadow-lg"
              priority
            />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl font-bold text-white mb-4">
              Innovative Feature Three
            </h2>
            <p className="text-xl text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
