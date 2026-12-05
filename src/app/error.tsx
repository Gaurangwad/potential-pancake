"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-md text-center">
        <Link href="/" className="inline-flex">
          <Logo />
        </Link>
        <h1 className="mt-10 font-display text-3xl font-600 text-[#f4f1e9]">Something went wrong.</h1>
        <p className="mt-3 text-[#9a978f]">
          It&apos;s on our side, not yours. Your statement wasn&apos;t stored — try again in a moment.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={reset} className="rounded-xl bg-ivy px-5 py-3 text-sm font-600 text-[#06110b] transition hover:bg-ivy-soft">
            Try again
          </button>
          <Link href="/" className="rounded-xl border border-white/15 px-5 py-3 text-sm font-600 text-[#e9f4ee] transition hover:border-white/30">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
