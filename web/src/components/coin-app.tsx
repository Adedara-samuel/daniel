"use client";

import { useState } from "react";
import type { Session } from "@/lib/preview-api";
import { Button } from "./button";
import { ConnectDialog } from "./connect-dialog";
import { Dashboard } from "./dashboard";

export function CoinApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [connecting, setConnecting] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-5">
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-canvas py-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span aria-hidden className="grid size-9 place-items-center rounded-full border-[3px] border-brand bg-gold text-sm font-extrabold text-brand-dark">D</span>
          <span className="text-lg font-bold">Deywhys Set Coin</span>
          <span className="rounded-full border border-line bg-panel px-3 py-1 text-xs font-semibold text-muted">Preview: sample data</span>
        </div>
        {session && (
          <div className="flex items-center gap-3 text-sm text-muted">
            <span>{session.walletName}</span>
            <Button variant="secondary" onClick={() => setSession(null)}>Disconnect</Button>
          </div>
        )}
      </header>

      <main>
        {session ? (
          <Dashboard />
        ) : (
          <section className="grid items-center gap-10 py-10 md:grid-cols-[1.15fr_1fr] md:gap-14 md:py-20">
            <div>
              <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl">
                Connect, do tasks, collect points.
              </h1>
              <p className="mt-5 max-w-[46ch] text-lg text-muted">
                Connect a wallet, complete simple tasks and follow your progress in one place.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="text-xl font-bold">Get started</h2>
              <p className="mt-1 text-muted">Choose a wallet to open your tasks.</p>
              <Button className="mt-5 w-full" onClick={() => setConnecting(true)}>Connect Wallet</Button>
              <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
                Never share your recovery phrase with any site.
              </p>
            </div>
          </section>
        )}
      </main>

      {connecting && (
        <ConnectDialog
          onClose={() => setConnecting(false)}
          onConnected={(next) => {
            setConnecting(false);
            setSession(next);
          }}
        />
      )}
    </div>
  );
}
