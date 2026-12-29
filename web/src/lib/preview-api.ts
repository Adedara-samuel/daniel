/**
 * Sample data for the interface preview. Nothing here contacts a wallet,
 * a blockchain or a server. Replace these functions when a backend exists.
 */
export type WalletOption = { id: string; name: string; detail: string };
export type Session = { walletName: string };
export type Task = { id: string; title: string; detail: string; points: number };

export const WALLET_OPTIONS: WalletOption[] = [
  { id: "mobile", name: "Mobile wallet", detail: "For wallet apps on a phone" },
  { id: "browser", name: "Browser wallet", detail: "For wallet extensions on a computer" },
  { id: "qr", name: "QR code", detail: "For scanning with another device" },
];

const TASKS: Task[] = [
  { id: "intro", title: "Read the project introduction", detail: "Learn what the project plans to do.", points: 50 },
  { id: "safety", title: "Learn wallet safety", detail: "Find out why a recovery phrase stays private.", points: 100 },
  { id: "quiz", title: "Take the short quiz", detail: "Answer a few questions about what you read.", points: 100 },
  { id: "feedback", title: "Send feedback", detail: "Tell the team what you think of the design.", points: 50 },
];

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function requestSession(wallet: WalletOption): Promise<Session> {
  await wait(1400);
  return { walletName: wallet.name };
}

export async function getTasks(): Promise<Task[]> {
  await wait(300);
  return TASKS;
}

export async function completeTask(id: string): Promise<string> {
  await wait(400);
  return id;
}
