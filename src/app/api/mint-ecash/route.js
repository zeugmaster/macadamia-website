import { NextResponse } from 'next/server';

export async function POST(request) {
  const { amount } = await request.json();

  const res = await fetch('https://faucet.regtest.macadamia.cash/api/mint-ecash', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount }),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  return NextResponse.json(data);
}
