import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-md text-center">
        <Link href="/" className="inline-flex">
          <Logo />
        </Link>
        <p className="mt-10 font-mono text-xs tracking-[0.28em] text-ivy">404</p>
        <h1 className="mt-3 font-display text-4xl font-600 text-[#f4f1e9]">Nothing oozing here.</h1>
        <p className="mt-3 text-[#9a978f]">This page doesn&apos;t exist, or it moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/audit" className="rounded-xl bg-ivy px-5 py-3 text-sm font-600 text-[#06110b] transition hover:bg-ivy-soft">
            Run my audit
          </Link>
          <Link href="/" className="rounded-xl border border-white/15 px-5 py-3 text-sm font-600 text-[#e9f4ee] transition hover:border-white/30">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
