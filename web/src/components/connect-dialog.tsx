"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { requestSession, WALLET_OPTIONS, type Session } from "@/lib/preview-api";
import { Button } from "./button";

type Props = { onClose: () => void; onConnected: (session: Session) => void };

export function ConnectDialog({ onClose, onConnected }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [approved, setApproved] = useState(false);
  const request = useMutation({ mutationFn: requestSession });

  const session = request.data;
  const title = approved
    ? "Wallet connected"
    : session
      ? "Approve connection"
      : request.isPending
        ? "Connecting…"
        : "Choose a wallet";

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => titleRef.current?.focus(), [title]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="connect-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-panel p-6 text-ink backdrop:bg-brand-dark/65"
    >
      <h2 id="connect-title" ref={titleRef} tabIndex={-1} className="text-xl font-bold">
        {title}
      </h2>
      <p className="mt-1 text-sm text-muted">Preview: sample account, your own wallet isn&apos;t contacted.</p>

      {!session && !request.isPending && (
        <div className="mt-5 grid gap-2.5">
          {WALLET_OPTIONS.map((wallet) => (
            <button
              key={wallet.id}
              type="button"
              onClick={() => request.mutate(wallet)}
              className="rounded-xl border border-line px-4 py-3 text-left transition-colors hover:border-brand hover:bg-brand-soft"
            >
              <span className="block font-semibold">{wallet.name}</span>
              <span className="block text-sm text-muted">{wallet.detail}</span>
            </button>
          ))}
          <Button variant="secondary" className="mt-2" onClick={onClose}>Cancel</Button>
        </div>
      )}

      {request.isPending && (
        <div className="mt-6 grid gap-6">
          <div aria-hidden className="size-11 animate-spin rounded-full border-4 border-line border-t-brand motion-reduce:animate-none" />
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
        </div>
      )}

      {session && !approved && (
        <>
          <dl className="mt-5 divide-y divide-line">
            {[
              ["Wallet", session.walletName],
              ["Account", "Sample account"],
              ["Network", "To be confirmed"],
              ["Site can see", "Public address only"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid gap-2.5">
            <Button onClick={() => setApproved(true)}>Approve</Button>
            <Button variant="secondary" onClick={onClose}>Reject</Button>
          </div>
        </>
      )}

      {session && approved && (
        <Button className="mt-6 w-full" onClick={() => onConnected(session)}>Go to tasks</Button>
      )}
    </dialog>
  );
}
