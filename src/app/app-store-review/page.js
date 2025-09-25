import Layout from '../components/Layout';
import Image from 'next/image';

export default function AppStoreReview() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          App Store Review QR Codes
        </h1>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        {/* Introduction Message */}
        <div className="bg-gray-800/50 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">
            Dear App Store Review Team,
          </h2>
          <div className="text-lg text-gray-300 space-y-4">
            <p>
              Attached you can find a selection of QR codes for testing application functionality.
            </p>
            <p>
              Two of them contain ecash tokens, the third is a QR code for a Lightning Network invoice.
            </p>
            <p>
              Please note that each ecash token can only be redeemed once, should you choose to do so.
            </p>
            <p>
              The unified QR scanner on the main wallet page supports both types and shows the relevant UI if a valid scan was performed.
            </p>
            <p>
              I will also update the review notes accordingly.
            </p>
            <p>
              Please do not hesitate to reach out with any additional questions.
            </p>
            <p className="pt-2">
              <strong>Best regards,</strong><br />
              <strong>Dario Lass</strong>
            </p>
          </div>
        </div>

        {/* QR Codes Section */}
        <div className="space-y-16">
          {/* Ecash QR Code - 16 sat */}
          <div className="flex flex-col items-center bg-gray-800/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ecash Token - 16 Satoshis
            </h3>
            <div className="bg-white p-6 rounded-lg">
              <Image
                src="/ecash-qr-16sat.png"
                alt="Ecash token QR code - 16 satoshis"
                width={450}
                height={450}
                className="rounded-lg"
                priority
              />
            </div>
            <p className="text-gray-400 mt-4 text-center text-sm">
              One-time use ecash token
            </p>
          </div>

          {/* Ecash QR Code - 32 sat */}
          <div className="flex flex-col items-center bg-gray-800/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ecash Token - 32 Satoshis
            </h3>
            <div className="bg-white p-6 rounded-lg">
              <Image
                src="/ecash-qr-32sat.png"
                alt="Ecash token QR code - 32 satoshis"
                width={450}
                height={450}
                className="rounded-lg"
                priority
              />
            </div>
            <p className="text-gray-400 mt-4 text-center text-sm">
              One-time use ecash token
            </p>
          </div>

          {/* Lightning Network Invoice QR Code */}
          <div className="flex flex-col items-center bg-gray-800/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Lightning Network Invoice
            </h3>
            <div className="bg-white p-6 rounded-lg">
              <Image
                src="/ln-invoice-qr.png"
                alt="Lightning Network invoice QR code"
                width={450}
                height={450}
                className="rounded-lg"
                priority
              />
            </div>
            <p className="text-gray-400 mt-4 text-center text-sm">
              Lightning Network payment invoice
            </p>
          </div>
        </div>

        {/* Additional Note */}
        <div className="mt-16 p-6 bg-blue-900/20 border border-blue-700/30 rounded-lg">
          <p className="text-blue-200 text-center">
            <strong>Testing Instructions:</strong> Use the wallet's main QR scanner to scan any of these codes. 
            The app will automatically detect the type and display the appropriate interface for each token or invoice.
          </p>
        </div>
      </div>
    </Layout>
  );
}
