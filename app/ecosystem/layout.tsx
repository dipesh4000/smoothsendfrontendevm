import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ecosystem | SmoothSend",
  description: "Discover our partner networks and projects that power gasless stablecoin transfers.",
};

export default function EcosystemLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
