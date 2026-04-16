import Layout from '../components/Layout';

const SECTIONS = [
  {
    number: '01',
    title: 'What is DLEQ Verification?',
    body: [
      'DLEQ (Discrete Logarithm Equality) verification is a cryptographic proof that ensures a Cashu token was created using the original private keys of the mint that issued it. This verification proves that the token is authentic and hasn\'t been tampered with.',
      "When you receive a token, DLEQ verification allows you to confirm that the mint's signature is valid without revealing any information about the token's value or your identity.",
    ],
  },
  {
    number: '02',
    title: 'Preventing Mint Fingerprinting',
    body: [
      'One of the key benefits of DLEQ verification is that it prevents the mint from fingerprinting your tokens. Without DLEQ, a malicious mint could potentially create unique signatures for different users, allowing them to track and identify individual token holders.',
      "DLEQ ensures that all tokens from a mint use the same cryptographic structure, making it impossible for the mint to distinguish between different users' tokens. This preserves your privacy and prevents any form of surveillance or tracking.",
    ],
  },
  {
    number: '03',
    title: 'Current State of Support',
    body: [
      "While DLEQ verification is a crucial security feature for Cashu tokens, it's important to note that these verifications are not yet universally supported across all mints and wallets in the ecosystem.",
      'Some mints may not implement DLEQ verification, and some wallets may not perform these checks. This means that while DLEQ provides strong security guarantees when properly implemented, the level of protection you receive may vary depending on which mints and wallets you use.',
    ],
  },
];

export default function TokenAuthenticity() {
  return (
    <Layout>
      <section className="px-6 md:px-8 pt-24 pb-20 max-w-5xl mx-auto">
        <span className="eyebrow block mb-4">Protocol</span>
        <h1 className="sf-expanded text-5xl md:text-7xl leading-[0.95] mb-8">
          Token
          <br />
          <span className="text-gray-500">Authenticity.</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
          How DLEQ verification ensures your Cashu tokens are authentic and private.
        </p>
      </section>

      <section className="px-6 md:px-8 pb-32 max-w-5xl mx-auto">
        <div className="space-y-px">
          {SECTIONS.map((s) => (
            <div
              key={s.number}
              className="section-border bg-white/[0.02] p-8 md:p-12 grid md:grid-cols-[auto_1fr] gap-6 md:gap-12"
            >
              <div className="sf-expanded text-5xl md:text-6xl text-white/20 leading-none">
                {s.number}
              </div>
              <div>
                <h2 className="sf-expanded text-2xl md:text-3xl mb-6">{s.title}</h2>
                <div className="space-y-4 text-gray-400 text-base md:text-lg leading-relaxed">
                  {s.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
