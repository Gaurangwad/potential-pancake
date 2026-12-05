import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Run your audit",
  description: "Upload a bank or credit-card statement and see your real monthly subscription burn in seconds. Statements are never stored.",
};

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
