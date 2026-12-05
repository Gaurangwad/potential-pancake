import { cn } from "@/lib/cn";

/**
 * Ooze wordmark — lowercase Space Grotesk "ooze" with a glowing mint dot,
 * identical to the landing page nav so the brand reads as one product.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex select-none items-center gap-1.5", className)} aria-label="Ooze">
      <span className="font-display text-[22px] font-600 lowercase leading-none tracking-[-0.02em] text-[#e9f4ee]">
        ooze
      </span>
      <span className="h-[7px] w-[7px] rounded-full bg-ivy shadow-[0_0_10px_rgba(105,230,171,0.8)]" aria-hidden="true" />
    </span>
  );
}
