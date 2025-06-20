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
          How DLEQ verification ensures your Cashu tokens are authentic and private
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="space-y-12">
          {/* Section 1 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              What is DLEQ Verification?
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              DLEQ (Discrete Logarithm Equality) verification is a cryptographic proof that ensures a Cashu token was created using the original private keys of the mint that issued it. This verification proves that the token is authentic and hasn't been tampered with.
            </p>
            <p className="text-xl text-gray-300">
              When you receive a token, DLEQ verification allows you to confirm that the mint's signature is valid without revealing any information about the token's value or your identity.
            </p>
          </div>

          {/* Section 2 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Preventing Mint Fingerprinting
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              One of the key benefits of DLEQ verification is that it prevents the mint from fingerprinting your tokens. Without DLEQ, a malicious mint could potentially create unique signatures for different users, allowing them to track and identify individual token holders.
            </p>
            <p className="text-xl text-gray-300">
              DLEQ ensures that all tokens from a mint use the same cryptographic structure, making it impossible for the mint to distinguish between different users' tokens. This preserves your privacy and prevents any form of surveillance or tracking.
            </p>
          </div>

          {/* Section 3 */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Current State of Support
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              While DLEQ verification is a crucial security feature for Cashu tokens, it's important to note that these verifications are not yet universally supported across all mints and wallets in the ecosystem.
            </p>
            <p className="text-xl text-gray-300">
              Some mints may not implement DLEQ verification, and some wallets may not perform these checks. This means that while DLEQ provides strong security guarantees when properly implemented, the level of protection you receive may vary depending on which mints and wallets you use.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
} 