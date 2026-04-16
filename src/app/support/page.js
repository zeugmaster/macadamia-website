import Layout from '../components/Layout';

const CHANNELS = [
  {
    icon: 'forum',
    eyebrow: 'Community',
    title: 'Telegram',
    body: 'Join our Telegram community for immediate support and discussions with other users.',
    cta: 'Join Telegram Channel',
    href: 'https://t.me/macadamiawallet',
    external: true,
  },
  {
    icon: 'bug_report',
    eyebrow: 'Report',
    title: 'GitHub Issues',
    body: 'Found a bug? Please report it on our GitHub repository to help improve macadamia.',
    cta: 'Open GitHub Issue',
    href: 'https://github.com/zeugmaster/macadamia/issues',
    external: true,
  },
  {
    icon: 'mail',
    eyebrow: 'Private',
    title: 'Email Support',
    body: 'For private inquiries, please reach out to the maintainer via email.',
    cta: 'Contact Support',
    href: 'mailto:support@macadamia.app',
    external: false,
  },
];

export default function Support() {
  return (
    <Layout>
      <section className="px-6 md:px-8 pt-24 pb-16 max-w-5xl mx-auto">
        <span className="eyebrow block mb-4">Get help</span>
        <h1 className="sf-expanded text-5xl md:text-7xl leading-[0.95]">
          Support.
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mt-8 font-light leading-relaxed">
          Three channels. Pick what fits the question.
        </p>
      </section>

      <section className="px-6 md:px-8 pb-32 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {CHANNELS.map((ch) => (
            <div
              key={ch.title}
              className="section-border bg-white/[0.02] hover:bg-white/[0.05] transition-colors p-8 flex flex-col"
            >
              <span className="material-symbols-outlined text-3xl text-white/50 mb-6 block">
                {ch.icon}
              </span>
              <span className="eyebrow block mb-3">{ch.eyebrow}</span>
              <h2 className="sf-expanded text-2xl mb-4">{ch.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">
                {ch.body}
              </p>
              <a
                href={ch.href}
                {...(ch.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 text-xs font-bold tracking-wider uppercase hover:bg-gray-200 transition-colors"
              >
                {ch.cta}
                <span className="material-symbols-outlined text-base">arrow_outward</span>
              </a>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
