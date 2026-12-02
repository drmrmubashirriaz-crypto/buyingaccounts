/** Shared cinematic backdrop — atmosphere, grain, drifting light. */
export default function SiteBackdrop() {
  return (
    <>
      <div className="ba-atmosphere absolute inset-0" aria-hidden />
      <div className="ba-mesh absolute inset-0" aria-hidden />
      <div className="ba-noise absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] animate-drift rounded-full bg-signal/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 top-32 h-[26rem] w-[26rem] animate-drift rounded-full bg-ember/12 blur-3xl [animation-delay:5s]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-[40rem] -translate-x-1/2 animate-drift rounded-full bg-ink-900/[0.04] blur-3xl [animation-delay:9s]"
        aria-hidden
      />
    </>
  );
}
