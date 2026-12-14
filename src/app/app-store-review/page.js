export const metadata = { title: "Test QR codes" };

const codes = [
  { title: "16 sat ecash", src: "/ecash-qr-16sat.png", viewBox: "16 28 496 496", width: 527, height: 724 },
  { title: "32 sat ecash", src: "/ecash-qr-32sat.png", viewBox: "12 26 496 496", width: 519, height: 723 },
  { title: "2 sat invoice", src: "/ln-invoice-qr.png", viewBox: "37 44 448 448", width: 525, height: 682 },
];

export default function AppStoreReview() {
  return (
    <article className="document wide">
      <h1>Test QR codes</h1>
      <p>For App Store review, open the scanner on the wallet’s home screen and scan a code. macadamia recognizes both ecash tokens and Lightning invoices. You can redeem each token once.</p>
      <div className="codes">
        {codes.map(({ title, src, viewBox, width, height }) => (
          <figure key={src}>
            <svg viewBox={viewBox} role="img" aria-label={`QR code for ${title}`}>
              <image href={src} width={width} height={height} />
            </svg>
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}
