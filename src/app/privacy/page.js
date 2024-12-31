import Layout from '../components/Layout';

export default function Privacy() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          Privacy Policy
        </h1>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="prose prose-invert max-w-none">
          <div className="text-xl text-gray-300">
            <p className="mb-8">
              <strong>Effective Date:</strong> January 1, 2025
            </p>
            
            <p className="mb-12">
              <strong>Macadamia Wallet</strong>, developed by <strong>cypherbase UG (haftungsbeschränkt)</strong>, 
              is committed to protecting your privacy. This Privacy Policy explains how we handle your information.
            </p>

            <h2 className="text-4xl font-bold text-white mb-6">
              No Data Collection
            </h2>
            <p className="mb-4">
              Macadamia Wallet is designed to prioritize your privacy. We do not collect, store, or share any personal 
              or non-personal information about you. This includes but is not limited to:
            </p>
            <ul className="list-disc pl-6 mb-12">
              <li>Personal data such as your name, email address, or phone number</li>
              <li>Financial data, transaction history, or wallet addresses</li>
              <li>Device data, including IP addresses, location, or usage statistics</li>
            </ul>

            <h2 className="text-4xl font-bold text-white mb-6">
              Local-Only Functionality
            </h2>
            <p className="mb-12">
              All features of Macadamia Wallet operate entirely on your device. Any data generated while using the app 
              is stored locally and is never transmitted to external servers or third parties.
            </p>

            <h2 className="text-4xl font-bold text-white mb-6">
              Third-Party Services
            </h2>
            <p className="mb-12">
              Macadamia Wallet does not integrate with third-party services, analytics providers, or advertising networks.
            </p>

            <h2 className="text-4xl font-bold text-white mb-6">
              Your Responsibilities
            </h2>
            <p className="mb-12">
              As a user, you are responsible for safeguarding your wallet keys and any sensitive information associated 
              with your cryptocurrency assets. We recommend taking appropriate security measures to protect your device and data.
            </p>

            <h2 className="text-4xl font-bold text-white mb-6">
              Changes to This Privacy Policy
            </h2>
            <p className="mb-12">
              We reserve the right to update this Privacy Policy as needed to reflect changes in legal requirements or app 
              functionality. Any updates will be effective immediately upon posting to this page.
            </p>

            <h2 className="text-4xl font-bold text-white mb-6">
              Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions or concerns about this Privacy Policy, please contact us at:
            </p>
            <p className="mb-4">
              <strong>cypherbase UG (haftungsbeschränkt)</strong>
            </p>
            <p className="mb-4">
              Kolonnenstraße 8, 10827 Berlin<br />
              support [at] macadamia.app
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
} 