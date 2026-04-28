import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation | SmoothSend",
  description: "Complete documentation for SmoothSend gasless transfers and SDK integration.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
