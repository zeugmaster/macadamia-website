import Link from "next/link";
import { appStore, Arrow } from "../components/Navigation";

export const metadata = { title: "Frequently asked questions" };

const questions = [
  {
    question: "What is macadamia?",
    answer: <>macadamia is an open-source iPhone wallet for <a href="https://cashu.space">Cashu</a>. You can send bitcoin as digital cash, receive it from another wallet or use it to pay a Lightning invoice.</>,
  },
  {
    question: "How do I get started?",
    answer: <>Download macadamia from the <a href={appStore}>App Store</a>. Create a wallet and write down your recovery phrase. Keep it private. To receive your first payment, scan a Cashu token or choose a mint and tap Receive to create a Lightning invoice.</>,
  },
  {
    question: "Who holds the bitcoin?",
    answer: "A mint holds the bitcoin and gives you ecash tokens in exchange. You depend on that mint to redeem them. If it shuts down or refuses to pay, you could lose your balance. Only keep amounts you can afford to lose.",
  },
  {
    question: "What does an unknown mint mean?",
    answer: "Someone sent you ecash from a mint you haven’t added. You can add it if you trust the operator, or try swapping the ecash to a mint you already use.",
  },
  {
    question: "How does the wallet check a token?",
    answer: <>With a signature proof, the wallet can check who issued a token. It still needs to contact the mint to check whether someone has spent it. <Link href="/token-authenticity">Learn about token verification</Link>.</>,
  },
  {
    question: "What does “Already Spent” mean?",
    answer: "The mint may have already processed the token. If you see this error or “outputs have already been signed before”, check your transaction history. If the balance looks wrong, keep the app installed and contact support with the exact error message.",
  },
  {
    question: "What should I do if the app crashes?",
    answer: <>Keep the app and its data on your phone. A recovery phrase alone may not restore every pending payment. Check the App Store for an update. If the crash happens again, <Link href="/support">contact support</Link> with your iOS version, app version and what you were doing. Never include your recovery phrase or tokens.</>,
  },
];

export default function FAQ() {
  return (
    <article className="document">
      <h1>Frequently asked questions</h1>
      {questions.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
      <Link className="text-link" href="/support">Contact support <Arrow /></Link>
    </article>
  );
}
