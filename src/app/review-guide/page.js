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
      className="mt-3 px-4 py-2 text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition"
    >
      {copied ? 'Copied!' : 'Copy token'}
    </button>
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
    <div className="bg-gray-800/50 rounded-lg p-8 mb-8">
      <div className="flex flex-col md:flex-row md:items-start gap-8">
        {/* Left: explanation */}
        <div className="flex-1">
          <div className="inline-block bg-green-900/40 border border-green-700/40 text-green-300 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            Recommended — Easiest
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Receive Ecash
          </h2>
          <p className="text-gray-300 mb-4">
            The quickest way to get sats into the wallet is to scan an ecash token. A fresh token has been generated below from the regtest faucet — open macadamia, tap the QR scanner on the main screen, and point it at the code.
          </p>
          <p className="text-gray-300 mb-4">
            The app will detect the token, show you the amount, and ask you to redeem it. Once redeemed the sats appear in your balance immediately — no Lightning routing required.
          </p>
          <p className="text-gray-400 text-sm">
            Each token is single-use. If the code below has already been spent, tap <strong className="text-gray-200">Refresh</strong> to generate a new one.
          </p>

          <details className="mt-6 group">
            <summary className="cursor-pointer text-gray-400 text-sm select-none hover:text-gray-200 transition list-none flex items-center gap-2">
              <span className="group-open:hidden">▶</span>
              <span className="hidden group-open:inline">▼</span>
              Alternative: Lightning Network invoice
            </summary>
            <div className="mt-3 pl-4 border-l border-gray-700 text-gray-400 text-sm space-y-2">
              <p>
                The same QR scanner also accepts bolt11 Lightning invoices. Create an invoice in any Lightning wallet, scan it with macadamia, and the app will melt ecash to pay it.
              </p>
              <p>
                This path requires the wallet to already hold a balance, so the ecash top-up above is the better first step.
              </p>
            </div>
          </details>
        </div>

        {/* Right: QR */}
        <div className="flex flex-col items-center shrink-0">
          {state.status === 'loading' && (
            <div className="w-72 h-72 flex items-center justify-center bg-gray-900/60 rounded-lg">
              <span className="text-gray-400 animate-pulse">Generating token…</span>
            </div>
          )}

          {state.status === 'error' && (
            <div className="w-72 flex flex-col items-center justify-center bg-red-900/30 border border-red-700/40 rounded-lg p-6 text-center">
              <p className="text-red-300 text-sm mb-4">{state.error}</p>
              <button
                onClick={fetchToken}
                className="px-4 py-2 bg-red-800/60 hover:bg-red-700/60 text-red-100 rounded-lg text-sm transition"
              >
                Try again
              </button>
            </div>
          )}

          {state.status === 'success' && (
            <>
              <div className="bg-white p-4 rounded-lg">
                <QRCodeSVG value={state.token} size={280} />
              </div>
              <p className="text-gray-300 mt-3 font-semibold">
                {state.amount} sats — regtest ecash
              </p>
              <CopyButton text={state.token} />
              <button
                onClick={fetchToken}
                className="mt-2 px-4 py-2 text-sm bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition"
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
  { url: 'https://mint1.regtest.macadamia.cash', note: 'Already added when you redeemed the ecash token above' },
  { url: 'https://mint2.regtest.macadamia.cash', note: 'Add this mint manually' },
  { url: 'https://mint3.regtest.macadamia.cash', note: 'Add this mint manually' },
];

function DistributeSection() {
  return (
    <div className="bg-gray-800/50 rounded-lg p-8">
      <h2 className="text-3xl font-bold text-white mb-4">
        Distribute Feature
      </h2>
      <p className="text-gray-300 mb-6">
        macadamia lets you spread your balance across multiple mints according to percentage allocations you define. When the actual balances drift from your targets, tapping <strong className="text-white">Distribute</strong> rebalances them automatically — moving sats between mints via Lightning Network payments in the background.
      </p>

      {/* Mint list */}
      <h3 className="text-lg font-semibold text-white mb-3">Step 1 — Add the regtest mints</h3>
      <p className="text-gray-300 mb-4 text-sm">
        You need at least two mints to try distribution. Mint 1 was already added when you received the ecash token. Add mints 2 and 3 by navigating to <strong className="text-white">Settings → Mints → Add Mint</strong> and pasting each URL:
      </p>
      <div className="space-y-3 mb-8">
        {MINTS.map(({ url, note }) => (
          <div key={url} className="flex flex-col sm:flex-row sm:items-center gap-2 bg-gray-900/50 rounded-lg px-4 py-3">
            <code className="text-green-300 text-sm font-mono flex-1 break-all">{url}</code>
            <span className="text-gray-500 text-xs shrink-0">{note}</span>
          </div>
        ))}
      </div>

      {/* Steps */}
      <h3 className="text-lg font-semibold text-white mb-3">Step 2 — Set your target allocations</h3>
      <ol className="list-decimal list-inside space-y-2 text-gray-300 text-sm mb-8">
        <li>Open the <strong className="text-white">Distribute</strong> tab (bottom navigation).</li>
        <li>You will see each of your mints listed with a percentage slider or input.</li>
        <li>Set target percentages that add up to 100 — for example 50 % / 25 % / 25 % across the three regtest mints.</li>
      </ol>

      <h3 className="text-lg font-semibold text-white mb-3">Step 3 — Trigger a distribution</h3>
      <ol className="list-decimal list-inside space-y-2 text-gray-300 text-sm mb-8">
        <li>Tap <strong className="text-white">Distribute</strong>. The app calculates how many sats need to move between mints to match your targets.</li>
        <li>macadamia melts ecash at one mint into a Lightning payment and immediately mints new ecash at the destination mint — all in one flow.</li>
        <li>After the operation completes, each mint balance reflects the allocation you configured.</li>
      </ol>

      <div className="p-5 bg-blue-900/20 border border-blue-700/30 rounded-lg">
        <p className="text-blue-200 text-sm">
          <strong>Note:</strong> All three mints above run on regtest Bitcoin — no real funds are involved. The Lightning channels connecting them are pre-funded, so routing should succeed without any setup on your end.
        </p>
      </div>
    </div>
  );
}

export default function ReviewGuide() {
  return (
    <Layout>
      {/* Hero */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          App Review Guide
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl">
          A hands-on walkthrough of macadamia Wallet for App Store review staff. All tokens and invoices use regtest Bitcoin — no real funds required.
        </p>
      </div>

      {/* Sections */}
      <div className="max-w-5xl mx-auto px-8 md:px-12 pb-24 space-y-8">
        <EcashSection />
        <DistributeSection />
      </div>
    </Layout>
  );
}
