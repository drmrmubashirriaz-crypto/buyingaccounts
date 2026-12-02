import Link from "next/link";

type Props = {
  href?: string;
  size?: "sm" | "lg";
};

/** Hero-level brand lockup used across chat + guides. */
export default function BrandMark({ href = "/", size = "lg" }: Props) {
  const title =
    size === "lg"
      ? "font-display text-[1.85rem] leading-none tracking-[-0.03em] text-ink-950 sm:text-[2.15rem]"
      : "font-display text-xl leading-none tracking-[-0.03em] text-ink-950 sm:text-2xl";

  const inner = (
    <span className="group inline-flex items-start gap-3">
      <span
        className={`relative mt-1 shrink-0 overflow-hidden rounded-xl bg-ink-950 shadow-brand ${
          size === "lg" ? "h-11 w-11 sm:h-12 sm:w-12" : "h-9 w-9"
        }`}
        aria-hidden
      >
        <span className="absolute inset-[3px] rounded-[0.55rem] bg-gradient-to-br from-signal via-signal-dim to-ember opacity-95" />
        <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-semibold tracking-tight text-ink-950 sm:text-base">
          BA
        </span>
      </span>
      <span>
        <span className={`${title} transition group-hover:text-ink-800`}>
          BuyingAccounts
        </span>
        <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.22em] text-ink-700/40 sm:text-[11px]">
          buyingaccounts.com
        </span>
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {inner}
      </Link>
    );
  }
  return inner;
}
