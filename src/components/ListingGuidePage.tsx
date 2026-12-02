import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import SiteBackdrop from "@/components/SiteBackdrop";
import type { ListingGuide } from "@/content/listings/types";

function formatUpdated(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function SectionList({
  items,
  bulletClass = "bg-signal",
}: {
  items: string[];
  bulletClass?: string;
}) {
  return (
    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-700/75 sm:text-[15px]">
      {items.map((item) => (
        <li key={item.slice(0, 40)} className="flex gap-2.5">
          <span
            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${bulletClass}`}
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950 sm:text-2xl">
      {children}
    </h2>
  );
}

export default function ListingGuidePage({ guide }: { guide: ListingGuide }) {
  const showBestFor = guide.sites.some((s) => s.bestFor);
  const hasRich =
    Boolean(guide.whoItsFor?.length) ||
    Boolean(guide.buyerChecklist?.length) ||
    Boolean(guide.scamRedFlags?.length) ||
    Boolean(guide.priceSnapshot) ||
    Boolean(guide.accountTypes?.length) ||
    Boolean(guide.safeBuySteps?.length) ||
    Boolean(guide.failureModes?.length) ||
    Boolean(guide.methodology) ||
    Boolean(guide.howChatCompares) ||
    Boolean(guide.faqs?.length);

  const faqJsonLd =
    guide.faqSchema && guide.faqs && guide.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      <SiteBackdrop />

      <header className="relative z-10 mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-5 pb-2 pt-6 sm:pt-10">
        <BrandMark href="/" size="lg" />
        <nav className="flex items-center gap-4 text-xs font-medium text-ink-700/50">
          <Link href="/" className="transition hover:text-ink-950">
            Chat
          </Link>
          <span className="text-ink-700/25" aria-hidden>
            /
          </span>
          <Link
            href="/guides"
            className="text-ink-950 underline decoration-signal/50 underline-offset-4 transition hover:decoration-signal"
          >
            Guides
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 pb-16 sm:px-5">
        <article className="animate-fade-up pt-6 sm:pt-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-signal-dim">
              Editorial guide · {guide.product}
            </p>
            {guide.lastUpdated ? (
              <p className="text-[11px] text-ink-700/40">
                Updated {formatUpdated(guide.lastUpdated)}
              </p>
            ) : null}
          </div>
          <h1 className="mt-3 max-w-2xl font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-950 sm:text-[2.75rem]">
            {guide.h1}
          </h1>

          <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-700/75 sm:text-base">
            {guide.intro.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>

          <p className="mt-5 max-w-2xl rounded-2xl ba-panel px-4 py-3.5 text-xs leading-relaxed text-ink-700/65 ring-1 ring-ink-900/8 sm:text-[13px]">
            {guide.disclaimer}
          </p>

          {guide.whoItsFor && guide.whoItsFor.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>Who this guide is for</SectionTitle>
              <SectionList items={guide.whoItsFor} />
            </section>
          ) : null}

          <div className="ba-panel mt-10 overflow-hidden rounded-[1.75rem] ring-1 ring-ink-900/10">
            <div className="border-b border-ink-900/8 px-4 py-4 sm:px-6">
              <SectionTitle>Comparison</SectionTitle>
              <p className="mt-1 text-xs text-ink-700/50">
                Standalone niche shops only — not marketplace aggregators.
                Order is editorial, not paid placement.
              </p>
            </div>

            <ul className="divide-y divide-ink-900/8 sm:hidden">
              {guide.sites.map((site) => (
                <li key={site.name} className="px-4 py-4">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg font-semibold text-ink-950 underline-offset-2 hover:underline"
                  >
                    {site.name}
                  </a>
                  {site.bestFor ? (
                    <p className="mt-2 text-sm text-ink-900">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-signal-dim">
                        Best for
                      </span>
                      <br />
                      {site.bestFor}
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm text-ink-800">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700/40">
                      Why listed
                    </span>
                    <br />
                    {site.whyListed}
                  </p>
                  <p className="mt-2 text-sm text-ink-700/70">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700/40">
                      Notes
                    </span>
                    <br />
                    {site.notes}
                  </p>
                  {site.pros && site.pros.length > 0 ? (
                    <p className="mt-2 text-sm text-ink-800">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700/40">
                        Pros
                      </span>
                      <br />
                      {site.pros.join(" · ")}
                    </p>
                  ) : null}
                  {site.cons && site.cons.length > 0 ? (
                    <p className="mt-2 text-sm text-ink-700/70">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700/40">
                        Cons
                      </span>
                      <br />
                      {site.cons.join(" · ")}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>

            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-900/8 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-700/45">
                    <th className="px-6 py-3.5">Site</th>
                    {showBestFor ? (
                      <th className="px-5 py-3.5">Best for</th>
                    ) : null}
                    <th className="px-5 py-3.5">Why listed</th>
                    <th className="px-5 py-3.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-900/8">
                  {guide.sites.map((site) => (
                    <tr key={site.name} className="align-top transition hover:bg-white/40">
                      <td className="px-6 py-4">
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-base font-semibold text-ink-950 underline-offset-2 hover:underline"
                        >
                          {site.name}
                        </a>
                        {site.pros && site.pros.length > 0 ? (
                          <p className="mt-2 text-xs text-ink-800">
                            <span className="text-ink-700/40">Pros: </span>
                            {site.pros.join(" · ")}
                          </p>
                        ) : null}
                        {site.cons && site.cons.length > 0 ? (
                          <p className="mt-1 text-xs text-ink-700/60">
                            <span className="text-ink-700/40">Cons: </span>
                            {site.cons.join(" · ")}
                          </p>
                        ) : null}
                      </td>
                      {showBestFor ? (
                        <td className="max-w-[11rem] px-5 py-4 font-medium text-ink-900">
                          {site.bestFor}
                        </td>
                      ) : null}
                      <td className="max-w-[14rem] px-5 py-4 text-ink-800">
                        {site.whyListed}
                      </td>
                      <td className="max-w-[16rem] px-5 py-4 text-ink-700/70">
                        {site.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {guide.accountTypes && guide.accountTypes.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>Account-type breakdown</SectionTitle>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {guide.accountTypes.map((item) => (
                  <li
                    key={item.title}
                    className="ba-panel rounded-2xl px-4 py-4 ring-1 ring-ink-900/8"
                  >
                    <p className="font-display text-base font-semibold text-ink-950">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-700/70">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {guide.priceSnapshot ? (
            <section className="mt-10">
              <SectionTitle>Price-range snapshot</SectionTitle>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700/70 sm:text-[15px]">
                {guide.priceSnapshot.summary}
              </p>
              <ul className="ba-panel mt-4 divide-y divide-ink-900/8 overflow-hidden rounded-2xl ring-1 ring-ink-900/8">
                {guide.priceSnapshot.bands.map((band) => (
                  <li
                    key={band.tier}
                    className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink-900">
                        {band.tier}
                      </p>
                      {band.note ? (
                        <p className="mt-0.5 text-xs text-ink-700/55">
                          {band.note}
                        </p>
                      ) : null}
                    </div>
                    <p className="shrink-0 font-display text-lg font-semibold tracking-tight text-ink-950 sm:text-xl">
                      {band.range}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {guide.buyerChecklist && guide.buyerChecklist.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>Buyer checklist</SectionTitle>
              <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-ink-700/75 sm:text-[15px]">
                {guide.buyerChecklist.map((item) => (
                  <li key={item.slice(0, 40)} className="pl-1">
                    {item}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {guide.safeBuySteps && guide.safeBuySteps.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>How to buy safely</SectionTitle>
              <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-ink-700/75 sm:text-[15px]">
                {guide.safeBuySteps.map((item) => (
                  <li key={item.slice(0, 40)} className="pl-1">
                    {item}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {guide.scamRedFlags && guide.scamRedFlags.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>Scam red flags</SectionTitle>
              <SectionList items={guide.scamRedFlags} bulletClass="bg-ember" />
            </section>
          ) : null}

          {guide.failureModes && guide.failureModes.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>Common failure modes</SectionTitle>
              <ul className="mt-4 space-y-3">
                {guide.failureModes.map((item) => (
                  <li
                    key={item.title}
                    className="ba-panel rounded-2xl px-4 py-3.5 ring-1 ring-ink-900/8"
                  >
                    <p className="text-sm font-semibold text-ink-950 sm:text-[15px]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-700/70">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {guide.methodology ? (
            <section className="mt-10">
              <SectionTitle>How we pick sites</SectionTitle>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700/70 sm:text-[15px]">
                {guide.methodology.summary}
              </p>
              <SectionList items={guide.methodology.points} />
            </section>
          ) : null}

          {guide.howChatCompares ? (
            <section className="ba-panel mt-10 rounded-[1.75rem] px-5 py-6 ring-1 ring-ink-900/8 sm:px-7 sm:py-7">
              <SectionTitle>{guide.howChatCompares.headline}</SectionTitle>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700/70 sm:text-[15px]">
                {guide.howChatCompares.body}
              </p>
              <SectionList items={guide.howChatCompares.points} />
            </section>
          ) : null}

          {guide.faqs && guide.faqs.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>FAQ</SectionTitle>
              <div className="mt-3 divide-y divide-ink-900/8 border-t border-ink-900/10">
                {guide.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group py-4 open:pb-5"
                  >
                    <summary className="cursor-pointer list-none text-sm font-semibold text-ink-900 marker:content-none sm:text-[15px] [&::-webkit-details-marker]:hidden">
                      <span className="flex items-start justify-between gap-3">
                        {faq.question}
                        <span
                          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-ink-950/5 text-ink-700/45 transition group-open:rotate-45 group-open:bg-signal/20 group-open:text-ink-950"
                          aria-hidden
                        >
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700/70">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {guide.relatedGuides && guide.relatedGuides.length > 0 ? (
            <section className="mt-10">
              <SectionTitle>Related guides</SectionTitle>
              <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {guide.relatedGuides.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.slug}`}
                      className="inline-flex rounded-xl bg-white/70 px-3.5 py-2.5 text-sm font-medium text-ink-900 shadow-lift ring-1 ring-ink-900/8 transition hover:bg-white hover:ring-ink-900/15"
                    >
                      {rel.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <aside className="ba-cta mt-10 animate-fade-up rounded-[1.75rem] px-5 py-7 text-mist-50 shadow-chat sm:px-8 sm:py-9 [animation-delay:120ms]">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              {guide.cta.headline}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-mist-100/70 sm:text-base">
              {guide.cta.body}
            </p>
            <Link
              href={guide.cta.href}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-signal px-5 py-3 text-sm font-semibold text-ink-950 shadow-lift transition hover:bg-signal-glow"
            >
              {guide.cta.buttonLabel}
            </Link>
          </aside>

          {hasRich && guide.lastUpdated ? (
            <p className="mt-6 text-[11px] text-ink-700/40">
              Editorial shortlist last reviewed{" "}
              {formatUpdated(guide.lastUpdated)}. Links and pricing on
              third-party shops change without notice.
            </p>
          ) : null}
        </article>
      </main>

      <footer className="relative z-10 mx-auto w-full max-w-3xl px-5 pb-8 text-xs text-ink-700/40">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink-900/10 pt-5">
          <Link href="/" className="font-medium transition hover:text-ink-900">
            Home / chat
          </Link>
          <Link
            href="/guides"
            className="font-medium transition hover:text-ink-900"
          >
            All guides
          </Link>
          <Link
            href={`/${guide.slug}`}
            className="font-medium transition hover:text-ink-900"
          >
            This guide
          </Link>
          <span className="ml-auto">BuyingAccounts · editorial guides</span>
        </div>
      </footer>
    </div>
  );
}
