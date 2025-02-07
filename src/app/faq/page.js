import Layout from '../components/Layout';

export default function FAQ() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          Frequently Asked Questions
        </h1>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="space-y-12">
          {/* FAQ Item */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              What is macadamia?
            </h2>
            <p className="text-xl text-gray-300">
              macadamia is a native iOS wallet for Cashu, an open-source Chaumian ecash protocol built for Bitcoin. It enables private, instant, and secure digital transactions.
            </p>
          </div>

          {/* FAQ Item */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              How do I get started?
            </h2>
            <p className="text-xl text-gray-300">
              Currently, macadamia is available in beta through TestFlight. Download TestFlight from the App Store, then use our invitation link to install macadamia.
            </p>
          </div>

          {/* FAQ Item */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Is it safe to use?
            </h2>
            <p className="text-xl text-gray-300">
              While we prioritize security, please note that macadamia is currently in beta. We recommend starting with small amounts while testing the app.
            </p>
          </div>

          {/* FAQ Item */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              The wallet says a mint is "unknown". What does that mean?
            </h2>
            <p className="text-xl text-gray-300">
              To protect the user from potentially malicious mints, the wallet will ask you whether you trust the mint and prompt you to add it. In the future you will be able to simply swap ecash to your preffered mint that is already in the wallet.
            </p>
          </div>

          {/* FAQ Item */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              I get an error saying "outputs have already been signed before" or "Already Spent".
              What should I do?
            </h2>
            <p className="text-xl text-gray-300">
              This error indicates an inconsistency in the wallets database. Restoring the wallet with its current backup seed phrase will let you use the ecash again. Please report such cases so we can quickly fix the issue. 
            </p>
          </div>

          {/* FAQ Item */}
          <div className="bg-gray-800/50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              The app crashed. What should I do?
            </h2>
            <p className="text-xl text-gray-300 mb-4">
              macadamia is currently in beta and some early versions might be unstable. 
              We are working hard to make sure the wallet is reliable and crash reports are very valuable. 
              If you have diagnostics sharing enabled they will be submitted automatically but you can also send them manually or include the crash report in a GitHub issue.
              </p>

              <p className="text-xl text-gray-300">
              To avoid any further issues with your current installation, please double check that you have your seed phrase backup saved, 
              then delete the app, reinstall the latest version from the App Store and restore the balance using your seed phrase.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
} 