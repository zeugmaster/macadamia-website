import Layout from '../components/Layout';
import Image from 'next/image';

const QR_CODES = [
  {
    label: 'Ecash Token',
    detail: '16 Satoshis',
    note: 'One-time use ecash token',
    src: '/ecash-qr-16sat.png',
    alt: 'Ecash token QR code - 16 satoshis',
  },
  {
    label: 'Ecash Token',
    detail: '32 Satoshis',
    note: 'One-time use ecash token',
    src: '/ecash-qr-32sat.png',
    alt: 'Ecash token QR code - 32 satoshis',
  },
  {
    label: 'Lightning Invoice',
    detail: 'Test Payment',
    note: 'Lightning Network payment invoice',
    src: '/ln-invoice-qr.png',
    alt: 'Lightning Network invoice QR code',
  },
];

export default function AppStoreReview() {
  return (
    <Layout>
      <section className="px-6 md:px-8 pt-24 pb-16 max-w-5xl mx-auto">
        <span className="eyebrow block mb-4">App Store Review</span>
        <h1 className="sf-expanded text-5xl md:text-7xl leading-[0.95]">
          Test QR Codes.
        </h1>
      </section>

      <section className="px-6 md:px-8 pb-24 max-w-5xl mx-auto">
        <div className="section-border bg-white/[0.02] p-8 md:p-10 mb-12">
          <h2 className="sf-expanded text-2xl md:text-3xl mb-6">
            Dear App Store Review Team,
          </h2>
          <div className="space-y-4 text-gray-400 text-base leading-relaxed">
            <p>
              Below you can find a selection of QR codes for testing application
              functionality.
            </p>
            <p>
              Two of them contain ecash tokens, the third is a QR code for a Lightning
              Network invoice.
            </p>
            <p>
              Please note that each ecash token can only be redeemed once, should you
              choose to do so.
            </p>
            <p>
              The unified QR scanner on the main wallet page supports both types and shows
              the relevant UI if a valid scan was performed.
            </p>
            <p>Please do not hesitate to reach out with any additional questions.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {QR_CODES.map((qr) => (
            <div
              key={qr.src}
              className="section-border bg-white/[0.02] p-6 flex flex-col items-center"
            >
              <div className="bg-white p-4 w-full">
                <Image
                  src={qr.src}
                  alt={qr.alt}
                  width={450}
                  height={450}
                  className="w-full h-auto"
                  priority
                />
              </div>
              <span className="eyebrow block mt-6 mb-2">{qr.label}</span>
              <p className="sf-expanded text-xl text-white">{qr.detail}</p>
              <p className="text-gray-500 text-xs text-center mt-3 leading-relaxed">
                {qr.note}
              </p>
            </div>
          ))}
        </div>

        <div className="section-border bg-white/[0.02] p-6 border-l-2 border-l-white/30">
          <p className="text-gray-400 text-sm leading-relaxed">
            <strong className="text-white">Testing Instructions.</strong> Use the wallet's
            main QR scanner to scan any of these codes. The app will automatically detect
            the type and display the appropriate interface for each token or invoice.
          </p>
        </div>
      </section>
    </Layout>
  );
}
