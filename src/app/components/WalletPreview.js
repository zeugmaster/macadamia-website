"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const screens = [
  ["wallet-home", "Wallet balance and recent payments"],
  ["payment-request", "Requesting ecash for a coffee"],
  ["mints", "Balances at three Cashu mints"],
  ["distribute", "Choosing how to split the balance across mints"],
];

export default function WalletPreview() {
  const [active, setActive] = useState(0);
  const start = useRef(null);

  function move(step) {
    setActive(index => (index + step + screens.length) % screens.length);
  }

  return (
    <div className="preview" role="group" aria-roledescription="carousel" aria-label="Wallet screens"
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <div className="device" aria-live="polite"
        onPointerDown={event => {
          start.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={event => {
          const distance = event.clientX - start.current;
          if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
        }}>
        {screens.map(([name, description], index) => (
          <Image
            key={name}
            src={`/screenshots/${name}.webp`}
            alt={description}
            aria-hidden={active !== index}
            width={1248}
            height={2267}
            unoptimized
            priority={index === 0}
            draggable={false}
          />
        ))}
      </div>
      <div className="controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous screen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>
        {screens.map(([name, description], index) => (
          <button type="button" className="dot" key={name} onClick={() => setActive(index)}
            aria-label={description} aria-pressed={index === active} />
        ))}
        <button type="button" onClick={() => move(1)} aria-label="Next screen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
