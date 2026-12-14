import Link from "next/link";
import { Arrow } from "../components/Navigation";

export const metadata = { title: "Token authenticity" };

export default function TokenAuthenticity() {
  return (
    <article className="document">
      <h1>Token authenticity</h1>
      <p>When you receive ecash, your wallet needs to check who signed the token and whether anyone has already spent it.</p>

      <h2>Checking the signature</h2>
      <p>Some Cashu tokens include a proof called DLEQ, short for discrete logarithm equality. It lets your wallet check that the mint signed the token with the key that matches its published public key.</p>
      <p>If your wallet already has that public key, it can check the signature offline. Support for these proofs varies by mint and wallet.</p>

      <h2>Why the key matters</h2>
      <p>A mint could try to mark a token by signing it with a different key. That could help the mint recognize the token later. Checking the proof helps your wallet spot that change.</p>

      <h2>Has the token been spent?</h2>
      <p>A copy of a spent token still has a valid signature. Your wallet needs to contact the mint to check the token’s status and redeem it.</p>
      <p>Cashu’s technical guides cover <a href="https://cashubtc.github.io/nuts/legacy/12/">signature proofs</a> and <a href="https://cashubtc.github.io/nuts/07/">token states</a> in detail.</p>
      <Link className="text-link" href="/faq">Back to the FAQ <Arrow /></Link>
    </article>
  );
}
