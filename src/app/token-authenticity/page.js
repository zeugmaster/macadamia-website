import Layout from '../components/Layout';

export default function TokenAuthenticity() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          Token Authenticity
        </h1>
        <p className="text-2xl text-gray-200 max-w-3xl mb-12">
          Understanding how macadamia ensures the authenticity and security of your Cashu tokens
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="space-y-12">
          {/* Section 1 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              How Cashu Token Authenticity Works
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Cashu tokens use cryptographic proofs to ensure authenticity. Each token contains a blind signature from a trusted mint, which proves that the token was legitimately issued without revealing the token's value or the user's identity.
            </p>
            <p className="text-xl text-gray-300">
              When you receive tokens in macadamia, the wallet automatically verifies these cryptographic proofs to ensure the tokens are authentic and haven't been tampered with.
            </p>
          </div>

          {/* Section 2 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Mint Verification
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              macadamia maintains a list of trusted mints and their public keys. When you receive tokens from an unknown mint, the wallet will prompt you to verify and add the mint to your trusted list.
            </p>
            <p className="text-xl text-gray-300">
              This verification process helps protect you from potentially malicious mints while giving you control over which mints you trust with your funds.
            </p>
          </div>

          {/* Section 3 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Double-Spending Protection
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Cashu tokens are protected against double-spending through the use of unique identifiers and cryptographic commitments. Each token can only be spent once, and the network prevents any attempt to spend the same token multiple times.
            </p>
            <p className="text-xl text-gray-300">
              macadamia automatically handles this protection, ensuring that your transactions are secure and that you can't accidentally double-spend your tokens.
            </p>
          </div>

          {/* Section 4 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Privacy-Preserving Verification
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              One of the key features of Cashu is that token verification can be performed without revealing the token's value or the user's identity. This means you can prove your tokens are authentic while maintaining complete privacy.
            </p>
            <p className="text-xl text-gray-300">
              macadamia implements these privacy-preserving verification methods, ensuring that your financial privacy is maintained while still providing robust security guarantees.
            </p>
          </div>

          {/* Section 5 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Best Practices for Token Security
            </h2>
            <div className="text-xl text-gray-300 space-y-4">
              <p>• Only accept tokens from mints you trust or have verified</p>
              <p>• Keep your wallet and seed phrase secure</p>
              <p>• Regularly update macadamia to the latest version</p>
              <p>• Report any suspicious activity or potential security issues</p>
              <p>• Use small amounts for testing before handling larger transactions</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
} 