import Link from "next/link";
import { Arrow, github } from "../components/Navigation";

export const metadata = { title: "Support" };

const channels = [
  {
    title: "Email support",
    description: "For private questions, write to support@macadamia.app.",
    href: "mailto:support@macadamia.app",
  },
  {
    title: "Telegram",
    description: "Ask other people who use macadamia about the wallet.",
    href: "https://t.me/macadamiawallet",
  },
  {
    title: "GitHub Issues",
    description: "Report a bug. Include your app and iOS versions and the steps that led to the problem.",
    href: `${github}/issues`,
  },
];

export default function Support() {
  return (
    <article className="document">
      <h1>Support</h1>
      <p>Check the <Link href="/faq">frequently asked questions</Link> or get in touch below. Keep your recovery phrase and ecash tokens private, even when talking to support.</p>
      <div className="channels">
        {channels.map(({ title, href, description }) => (
          <a className="channel" key={href} href={href}>
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
            <Arrow />
          </a>
        ))}
      </div>
    </article>
  );
}
