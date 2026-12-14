'use client';

import { useState, useEffect, useCallback } from 'react';
import { QRCodeSVG } from 'qrcode.react';

function randomAmount() {
  return Math.random() < 0.5 ? 1024 : 2048;
}

function CopyButton({ text }) {
  const [label, setLabel] = useState('Copy token');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied');
      setTimeout(() => setLabel('Copy token'), 2000);
    } catch {
      setLabel('Copy manually');
    }
  }

  return label === 'Copy manually' ? (
    <label>Copy the token below
      <textarea readOnly value={text} onFocus={event => event.target.select()} />
    </label>
  ) : (
    <button onClick={handleCopy} aria-live="polite">{label}</button>
  );
}

function LightningSection() {
  const [invoice, setInvoice] = useState('');
  const [state, setState] = useState({ status: 'idle', paymentHash: null, paidFrom: null, error: null });

  async function handlePay() {
    const trimmed = invoice.trim();
    if (!trimmed) return;
    setState({ status: 'loading', paymentHash: null, paidFrom: null, error: null });
    try {
      const res = await fetch('/api/pay-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bolt11: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? data?.message ?? `Payment failed (${res.status})`);
      }
      setState({ status: 'success', paymentHash: data.payment_hash, paidFrom: data.paid_from, error: null });
    } catch (err) {
      setState({ status: 'error', paymentHash: null, paidFrom: null, error: err.message });
    }
  }

  function handleReset() {
    setInvoice('');
    setState({ status: 'idle', paymentHash: null, paidFrom: null, error: null });
  }

  return (
    <section>
      <h2>Receive via Lightning</h2>
      <p>
        You can also add <code>mint1.regtest.macadamia.cash</code> as a mint, then
        choose <strong>Receive → Lightning</strong>. Enter an amount and paste the
        BOLT11 invoice here. The test faucet will pay the invoice.
      </p>
      {state.status === 'success' ? (
        <div role="status">
          <p><strong>Invoice paid.</strong> Check your balance in macadamia in a few seconds.</p>
          {state.paidFrom && <p>Paid via {state.paidFrom}</p>}
          <button onClick={handleReset}>Pay another invoice</button>
        </div>
      ) : (
        <>
          <label htmlFor="invoice">Regtest invoice</label>
          <textarea
            id="invoice"
            value={invoice}
            onChange={(e) => setInvoice(e.target.value)}
            placeholder="lnbcrt1u1p..."
            rows={3}
          />
          <button onClick={handlePay} disabled={!invoice.trim() || state.status === 'loading'}>
            {state.status === 'loading' ? 'Paying…' : 'Pay invoice'}
          </button>
          {state.status === 'error' && <p role="alert">{state.error}</p>}
        </>
      )}
    </section>
  );
}

function EcashSection() {
  const [state, setState] = useState({ status: 'idle', token: null, amount: null, error: null });

  const fetchToken = useCallback(async () => {
    setState({ status: 'loading', token: null, amount: null, error: null });
    try {
      const res = await fetch('/api/mint-ecash', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: randomAmount() }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Faucet returned ${res.status}: ${text}`);
      }
      const { token, amount } = await res.json();
      setState({ status: 'success', token, amount, error: null });
    } catch (err) {
      setState({ status: 'error', token: null, amount: null, error: err.message });
    }
  }, []);

  useEffect(() => {
    fetchToken();
  }, [fetchToken]);

  return (
    <section className="receive">
      <div>
        <h2>Receive ecash</h2>
        <p>Open the QR scanner on the wallet’s home screen and scan this code. Check the amount and redeem the token to add the test sats to your balance.</p>
        <p>Each token works once. Choose <strong>Refresh token</strong> for a new one.</p>
      </div>
      <div className="token" aria-live="polite">
        {state.status === 'error' ? (
          <>
            <p role="alert">{state.error}</p>
            <button onClick={fetchToken}>Try again</button>
          </>
        ) : state.status === 'success' ? (
          <>
            <QRCodeSVG value={state.token} size={280} title="Regtest ecash token" />
            <strong>{state.amount} sats</strong>
            <div className="flex flex-wrap justify-center gap-2">
              <CopyButton text={state.token} />
              <button onClick={fetchToken}>Refresh token</button>
            </div>
          </>
        ) : <p>Generating a token…</p>}
      </div>
    </section>
  );
}

const mints = [
  'https://mint1.regtest.macadamia.cash',
  'https://mint2.regtest.macadamia.cash',
  'https://mint3.regtest.macadamia.cash',
];

export default function ReviewGuide() {
  return (
    <article className="document wide guide">
      <h1>App review guide</h1>
      <p>Test macadamia with regtest bitcoin. The tokens and invoices on this page have no real value.</p>
      <EcashSection />
      <LightningSection />
      <section>
        <h2>Distribute funds</h2>
        <p>Use at least two mints to try splitting your balance. The test mints already have funded Lightning channels.</p>
        <h3>Add the mints</h3>
        <p>Redeeming the token adds the first mint. In <strong>Mints → Add Mint</strong>, paste the other two addresses one at a time.</p>
        <ul>
          {mints.map(url => <li key={url}><code>{url}</code></li>)}
        </ul>
        <h3>Set the percentages</h3>
        <p>Go to <strong>Mints → Distribute</strong>. Set a target for each mint so the total is 100%. Try 50% for the first mint and 25% each for the other two.</p>
        <h3>Move the funds</h3>
        <p>Tap <strong>Distribute</strong>. macadamia calculates how many sats to move and pays Lightning invoices between mints. When it finishes, check the new balance at each mint.</p>
      </section>
    </article>
  );
}
