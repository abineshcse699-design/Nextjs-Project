"use client";

import { useState } from "react";
import SignalWeave from "./SignalWeave";

export default function Hero() {
  const [query, setQuery] = useState("");
  const [teamSize, setTeamSize] = useState("");

  return (
    <section className="relative overflow-hidden bg-base">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#0B0B14 1px, transparent 1px), linear-gradient(90deg, #0B0B14 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 py-16 lg:grid-cols-[1fr_1fr] lg:px-10 lg:py-24">
        {/* Left: headline + search-style bar */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal-violet/25 bg-signal-violet/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-signal-violet">
            Product engineering, AI-native
          </span>

          <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4rem]">
            AI-driven software,
            <br />
            built to{" "}
            <span className="bg-signal-gradient bg-clip-text text-transparent">
              ship and scale
            </span>
          </h1>

          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-slate">
            We design and engineer high-performance products, custom-fit to
            how your business actually runs, from first prototype to
            production scale.
          </p>

          <button
            type="button"
            className="mt-6 flex items-center gap-3 font-body text-[15px] font-semibold text-ink transition-colors hover:text-signal-violet"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                <path d="M0 0.5v13l12-6.5-12-6.5Z" />
              </svg>
            </span>
            Watch how we ship
          </button>

          {/* Search-style bar, repurposed as a quick project intake */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl bg-ink p-2 sm:flex-row sm:items-center sm:gap-0 sm:rounded-full"
          >
            <div className="flex flex-1 items-center gap-3 px-4 py-3">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="shrink-0 text-white/40"
                aria-hidden="true"
              >
                <circle cx="7" cy="7" r="5.2" stroke="currentColor" strokeWidth="1.5" />
                <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="What are you building?"
                className="w-full bg-transparent font-body text-[15px] text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>

            <div className="hidden h-6 w-px bg-white/15 sm:block" />

            <div className="flex flex-1 items-center gap-3 px-4 py-3">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="shrink-0 text-white/40"
                aria-hidden="true"
              >
                <path
                  d="M8 1.5c-2.9 0-5.2 2.2-5.2 5 0 3.6 5.2 8 5.2 8s5.2-4.4 5.2-8c0-2.8-2.3-5-5.2-5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="8" cy="6.6" r="1.7" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <input
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                type="text"
                placeholder="Team size"
                className="w-full bg-transparent font-body text-[15px] text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              aria-label="Get started"
              className="flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full bg-signal-gradient text-white transition-transform hover:scale-105 sm:self-auto"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>

          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-black/10 pt-8">
            <div>
              <dt className="font-display text-2xl font-bold text-ink">40+</dt>
              <dd className="mt-1 font-body text-sm text-slate">Products shipped</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-ink">6 wks</dt>
              <dd className="mt-1 font-body text-sm text-slate">Avg. to first POC</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-ink">24/7</dt>
              <dd className="mt-1 font-body text-sm text-slate">Engineering support</dd>
            </div>
          </dl>
        </div>

        {/* Right: visual panel with diagonal brand-color cut, like the reference layout */}
        <div className="relative z-10 aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-ink sm:aspect-[16/11] lg:aspect-[4/5]">
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <SignalWeave />
          </div>

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, transparent 55%, rgba(62,139,255,0.85) 68%, rgba(108,76,241,0.95) 100%)",
              clipPath: "polygon(100% 0, 100% 100%, 40% 100%, 100% 20%)",
            }}
            aria-hidden="true"
          />

          <div className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse-node rounded-full bg-white" />
            <span className="font-body text-xs font-medium text-white">
              Live delivery pod
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}