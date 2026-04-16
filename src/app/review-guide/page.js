'use client';

import { useState, useEffect, useCallback } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Layout from '../components/Layout';

function randomAmount() {
  return Math.random() < 0.5 ? 1024 : 2048;
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="mt-3 px-4 py-2 text-[11px] tracking-[0.2em] uppercase font-bold bg-white/10 hover:bg-white/15 text-white section-border transition-colors"
    >
      {copied ? 'Copied' : 'Copy token'}
    </button>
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
    <div className="mt-8 border-t border-white/10 pt-8">
      <span className="eyebrow block mb-3">Alternative — Mint via Lightning</span>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
        In macadamia, add{' '}
        <span className="text-white font-mono text-xs">mint1.regtest.macadamia.cash</span>{' '}
        as a mint, then go to <strong className="text-white">Receive → Lightning</strong>,
        enter an amount, and copy the bolt11 invoice the app generates. Paste it below and
        tap <strong className="text-white">Pay Invoice</strong> — the faucet will settle it
        so the mint releases ecash to your wallet.
      </p>

      {state.status !== 'success' && (
        <div className="flex flex-col gap-3">
          <textarea
            value={invoice}
            onChange={(e) => setInvoice(e.target.value)}
            placeholder="lnbcrt1u1p..."
            rows={3}
            className="w-full bg-black section-border focus:border-white/30 outline-none px-4 py-3 text-gray-200 text-xs font-mono placeholder-gray-600 resize-none transition-colors"
          />
          <button
            onClick={handlePay}
            disabled={!invoice.trim() || state.status === 'loading'}
            className="self-start bg-white text-black px-6 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {state.status === 'loading' ? 'Paying…' : 'Pay Invoice'}
          </button>
          {state.status === 'error' && (
            <p className="text-red-400 text-sm">{state.error}</p>
          )}
        </div>
      )}

      {state.status === 'success' && (
        <div className="section-border bg-white/[0.02] px-6 py-5">
          <p className="text-white font-bold mb-2 sf-expanded">Invoice paid</p>
          <p className="text-gray-400 text-xs leading-relaxed">
            The mint has been notified. Switch back to macadamia — your balance should
            update within a few seconds.
          </p>
          {state.paidFrom && (
            <p className="text-gray-500 text-xs mt-2">Paid via {state.paidFrom}</p>
          )}
          <button
            onClick={handleReset}
            className="mt-4 px-4 py-2 text-[10px] tracking-[0.2em] uppercase font-bold bg-white/10 hover:bg-white/15 text-white section-border transition-colors"
          >
            Pay another invoice
          </button>
        </div>
      )}
    </div>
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
    <div className="section-border bg-white/[0.02] p-8 md:p-10 mb-6">
      <div className="flex flex-col md:flex-row md:items-start gap-10">
        <div className="flex-1">
          <span className="inline-block section-border bg-white/5 text-white text-[10px] font-bold uppercase tracking-[0.25em] px-3 py-1.5 mb-6">
            Recommended · Easiest
          </span>
          <h2 className="sf-expanded text-3xl md:text-4xl mb-6">Receive Ecash</h2>
          <p className="text-gray-400 mb-4 leading-relaxed">
            The quickest way to get sats into the wallet is to scan an ecash token. A fresh
            token has been generated below from the regtest faucet — open macadamia, tap
            the QR scanner on the main screen, and point it at the code.
          </p>
          <p className="text-gray-400 mb-4 leading-relaxed">
            The app will detect the token, show you the amount, and ask you to redeem it.
            Once redeemed the sats appear in your balance immediately — no Lightning
            routing required.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed">
            Each token is single-use. If the code below has already been spent, tap{' '}
            <strong className="text-white">Refresh</strong> to generate a new one.
          </p>

          <LightningSection />
        </div>

        <div className="flex flex-col items-center shrink-0">
          {state.status === 'loading' && (
            <div className="w-72 h-72 flex items-center justify-center section-border bg-white/[0.02]">
              <span className="text-gray-500 text-xs tracking-[0.3em] uppercase animate-pulse">
                Generating
              </span>
            </div>
          )}

          {state.status === 'error' && (
            <div className="w-72 flex flex-col items-center justify-center section-border bg-red-950/40 p-6 text-center">
              <p className="text-red-300 text-sm mb-4">{state.error}</p>
              <button
                onClick={fetchToken}
                className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-bold tracking-wider uppercase section-border transition-colors"
              >
                Try again
              </button>
            </div>
          )}

          {state.status === 'success' && (
            <>
              <div className="bg-white p-4">
                <QRCodeSVG value={state.token} size={280} />
              </div>
              <p className="text-white mt-4 sf-expanded text-lg">
                {state.amount} sats
              </p>
              <p className="text-gray-500 text-[10px] tracking-[0.3em] uppercase mt-1">
                Regtest ecash
              </p>
              <CopyButton text={state.token} />
              <button
                onClick={fetchToken}
                className="mt-2 px-4 py-2 text-[11px] tracking-[0.2em] uppercase font-bold bg-white/10 hover:bg-white/15 text-white section-border transition-colors"
              >
                Refresh token
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const MINTS = [
  {
    url: 'https://mint1.regtest.macadamia.cash',
    note: 'Already added when you redeemed the ecash token above',
  },
  {
    url: 'https://mint2.regtest.macadamia.cash',
    note: 'Add this mint manually',
  },
  {
    url: 'https://mint3.regtest.macadamia.cash',
    note: 'Add this mint manually',
  },
];

function DistributeSection() {
  return (
    <div className="section-border bg-white/[0.02] p-8 md:p-10">
      <h2 className="sf-expanded text-3xl md:text-4xl mb-6">Distribute Feature</h2>
      <p className="text-gray-400 mb-8 leading-relaxed">
        macadamia lets you spread your balance across multiple mints according to percentage
        allocations you define. When your actual balances drift from those targets, you can
        navigate to <strong className="text-white">Mints → Distribute</strong> and initiate a
        rebalance — the app will move sats between mints via Lightning Network payments until
        each mint matches your configured allocation.
      </p>

      <span className="eyebrow block mb-3">Step 01 · Add the regtest mints</span>
      <p className="text-gray-400 mb-6 text-sm leading-relaxed">
        You need at least two mints to try distribution. Mint 1 was already added when you
        received the ecash token. Add mints 2 and 3 by navigating to{' '}
        <strong className="text-white">Mints → Add Mint</strong> and pasting each URL:
      </p>
      <div className="space-y-2 mb-10">
        {MINTS.map(({ url, note }) => (
          <div
            key={url}
            className="flex flex-col sm:flex-row sm:items-center gap-2 section-border bg-black px-4 py-3"
          >
            <code className="text-white text-sm font-mono flex-1 break-all">{url}</code>
            <span className="text-gray-500 text-[10px] uppercase tracking-wider shrink-0">
              {note}
            </span>
          </div>
        ))}
      </div>

      <span className="eyebrow block mb-3">Step 02 · Set your target allocations</span>
      <ol className="list-decimal list-inside space-y-2 text-gray-400 text-sm mb-10 leading-relaxed">
        <li>
          Navigate to <strong className="text-white">Mints → Distribute</strong>.
        </li>
        <li>You will see each of your mints listed with a percentage input.</li>
        <li>
          Set target percentages that add up to 100 — for example 50 % / 25 % / 25 % across
          the three regtest mints.
        </li>
      </ol>

      <span className="eyebrow block mb-3">Step 03 · Initiate a distribution</span>
      <ol className="list-decimal list-inside space-y-2 text-gray-400 text-sm mb-10 leading-relaxed">
        <li>
          Tap <strong className="text-white">Distribute</strong>. The app calculates how
          many sats need to move between mints to match your targets.
        </li>
        <li>
          macadamia melts ecash at one mint into a Lightning payment and mints new ecash at
          the destination mint.
        </li>
        <li>After the operation completes, each mint balance reflects the allocation you configured.</li>
      </ol>

      <div className="section-border bg-white/[0.02] p-5 border-l-2 border-l-white/30">
        <p className="text-gray-400 text-sm leading-relaxed">
          <strong className="text-white">Note.</strong> All three mints above run on regtest
          Bitcoin — no real funds are involved. The Lightning channels connecting them are
          pre-funded, so routing should succeed without any setup on your end.
        </p>
      </div>
    </div>
  );
}

export default function ReviewGuide() {
  return (
    <Layout>
      <section className="px-6 md:px-8 pt-24 pb-16 max-w-5xl mx-auto">
        <span className="eyebrow block mb-4">App Review</span>
        <h1 className="sf-expanded text-5xl md:text-7xl leading-[0.95] mb-8">
          Review Guide.
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
          A hands-on walkthrough of macadamia Wallet for App Store review staff. All tokens
          and invoices use regtest Bitcoin — no real funds required.
        </p>
      </section>

      <section className="px-6 md:px-8 pb-32 max-w-5xl mx-auto space-y-6">
        <EcashSection />
        <DistributeSection />
      </section>
    </Layout>
  );
}
