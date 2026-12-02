import type { Metadata } from "next";
import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import SiteBackdrop from "@/components/SiteBackdrop";
import { listingGuides } from "@/content/listings";

export const metadata: Metadata = {
  title: "Guides — Best sites to buy accounts | BuyingAccounts",
  description:
    "Editorial best-sites guides for Instagram, Snapchat, Semrush, Discord, CODM, Fortnite, Netflix, Steam, and more — niche-shop comparisons and chat quotes.",
};

export default function GuidesIndexPage() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      <SiteBackdrop />

      <header className="relative z-10 mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-5 pb-2 pt-6 sm:pt-10">
        <BrandMark href="/" size="lg" />
        <Link
          href="/"
          className="rounded-xl bg-ink-950 px-3 py-1.5 text-xs font-medium text-mist-50 transition hover:bg-ink-800"
        >
          Open chat
        </Link>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 pb-16 sm:px-5">
        <div className="animate-fade-up pt-6 sm:pt-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-signal-dim">
            Editorial guides
          </p>
          <h1 className="mt-3 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-950 sm:text-[2.75rem]">
            Best sites to buy accounts
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-700/70 sm:text-base">
            Niche-shop comparisons with deep product links — plus a chat quote
            if you want BuyingAccounts to source for you.
          </p>

          <ul className="ba-panel mt-9 divide-y divide-ink-900/8 overflow-hidden rounded-[1.75rem] ring-1 ring-ink-900/10">
            {listingGuides.map((g, i) => (
              <li key={g.slug}>
                <Link
                  href={`/${g.slug}`}
                  className="group flex items-center justify-between gap-4 px-5 py-5 transition hover:bg-white/55 sm:px-6"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <span>
                    <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-ink-950 transition group-hover:text-ink-800">
                      {g.product}
                    </span>
                    <span className="mt-1 block text-sm text-ink-700/60">
                      {g.h1}
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-sm text-mist-50 transition group-hover:bg-signal group-hover:text-ink-950">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
