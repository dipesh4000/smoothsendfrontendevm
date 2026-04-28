import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gasless Transfer | SmoothSend",
  description: "Send USDC and USDT without paying gas fees across Aptos, Arbitrum, Base, and Avalanche.",
};

export default function TransferLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
