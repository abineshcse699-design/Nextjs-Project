"use client";

import Reveal from "./Reveal";

export default function TrustedClients() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="relative min-h-[560px] w-full">
        {/* Swirling gradient / particle backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 75% 15%, rgba(108,76,241,0.55), transparent 60%), radial-gradient(ellipse 70% 60% at 95% 5%, rgba(236,72,153,0.4), transparent 65%), radial-gradient(ellipse 80% 80% at 20% 90%, rgba(62,139,255,0.35), transparent 60%), #0B0B14",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 animate-drift opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(2px 2px at 20% 30%, rgba(255,255,255,0.8) 0, transparent 100%), radial-gradient(1.5px 1.5px at 70% 20%, rgba(255,255,255,0.6) 0, transparent 100%), radial-gradient(2px 2px at 85% 65%, rgba(255,255,255,0.7) 0, transparent 100%), radial-gradient(1.5px 1.5px at 40% 80%, rgba(255,255,255,0.5) 0, transparent 100%), radial-gradient(2px 2px at 60% 45%, rgba(255,255,255,0.6) 0, transparent 100%)",
            backgroundSize: "500px 500px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Contact us — vertical side tab */}
        <a
          href="#contact"
          className="absolute right-0 top-1/3 z-10 flex -translate-y-1/2 items-center gap-2 rounded-l-xl bg-signal-blue px-3 py-5 font-body text-sm font-semibold text-white shadow-lg transition-colors hover:bg-signal-violet"
          style={{ writingMode: "vertical-rl" }}
        >
          Contact us
        </a>

        {/* Overlay card, bottom-left */}
        <Reveal className="absolute bottom-0 left-0 max-w-2xl">
          <div className="rounded-tr-3xl border-t border-r border-white/10 bg-ink/85 p-10 backdrop-blur-md lg:p-14">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-signal-blue">
              Research
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
              Closing the AI execution gap in enterprise engineering
            </h2>
            <p className="mt-4 max-w-xl font-body leading-relaxed text-white/70">
              In our latest field study, most engineering leaders can&apos;t
              yet point to measurable output gains from their AI investment.
              The teams pulling ahead share one thing: infrastructure built
              to actually run what they ship.
            </p>
            <a
              href="#report"
              className="mt-6 inline-flex items-center gap-2 font-body text-[15px] font-semibold text-signal-blue transition-colors hover:text-white"
            >
              Read the report
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M1 7h11M8 3l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </Reveal>

        {/* Back to top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="absolute bottom-6 right-6 z-10 flex items-center gap-2 rounded-full bg-signal-gradient px-5 py-2.5 font-body text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(108,76,241,0.6)] transition-transform hover:scale-[1.04]"
        >
          Back to top
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M7 11V2M3 6l4-4 4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}