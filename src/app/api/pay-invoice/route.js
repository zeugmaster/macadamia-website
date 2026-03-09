import { NextResponse } from 'next/server';

export async function POST(request) {
  const { bolt11 } = await request.json();

  const res = await fetch('https://faucet.regtest.macadamia.cash/api/pay-invoice', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bolt11 }),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  return NextResponse.json(data);
}
