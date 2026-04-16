import Layout from '../components/Layout';

const FAQS = [
  {
    q: 'What is macadamia?',
    a: 'macadamia is a native iOS wallet for Cashu, an open-source Chaumian ecash protocol built for Bitcoin. It enables private, instant, and secure digital transactions.',
  },
  {
    q: 'How do I get started?',
    a: 'Currently, macadamia is available in beta through TestFlight. Download TestFlight from the App Store, then use our invitation link to install macadamia.',
  },
  {
    q: 'Is it safe to use?',
    a: 'While we prioritize security, please note that macadamia is currently in beta. We recommend starting with small amounts while testing the app.',
  },
  {
    q: 'The wallet says a mint is "unknown". What does that mean?',
    a: 'To protect the user from potentially malicious mints, the wallet will ask you whether you trust the mint and prompt you to add it. In the future you will be able to simply swap ecash to your preferred mint that is already in the wallet.',
  },
  {
    q: 'I get an error saying "outputs have already been signed before" or "Already Spent". What should I do?',
    a: 'This error indicates an inconsistency in the wallets database. Restoring the wallet with its current backup seed phrase will let you use the ecash again. Please report such cases so we can quickly fix the issue.',
  },
  {
    q: 'The app crashed. What should I do?',
    a: 'macadamia is currently in beta and some early versions might be unstable. We are working hard to make sure the wallet is reliable and crash reports are very valuable. If you have diagnostics sharing enabled they will be submitted automatically but you can also send them manually or include the crash report in a GitHub issue. To avoid any further issues with your current installation, please double check that you have your seed phrase backup saved, then delete the app, reinstall the latest version from the App Store and restore the balance using your seed phrase.',
  },
];

export default function FAQ() {
  return (
    <Layout>
      <section className="px-6 md:px-8 pt-24 pb-16 max-w-5xl mx-auto">
        <span className="eyebrow block mb-4">Support</span>
        <h1 className="sf-expanded text-5xl md:text-7xl leading-[0.95]">
          Frequently Asked
          <br />
          <span className="text-gray-500">Questions.</span>
        </h1>
      </section>

      <section className="px-6 md:px-8 pb-32 max-w-5xl mx-auto">
        <div className="space-y-px">
          {FAQS.map(({ q, a }, i) => (
            <details
              key={i}
              className="section-border bg-white/[0.02] hover:bg-white/[0.04] transition-colors group"
            >
              <summary className="flex items-start justify-between gap-6 p-6 md:p-8 cursor-pointer list-none">
                <h2 className="sf-expanded text-xl md:text-2xl text-white flex-1">
                  {q}
                </h2>
                <span className="material-symbols-outlined text-white/50 group-open:rotate-45 transition-transform shrink-0 mt-1">
                  add
                </span>
              </summary>
              <div className="px-6 md:px-8 pb-6 md:pb-8">
                <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
                  {a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </Layout>
  );
}
