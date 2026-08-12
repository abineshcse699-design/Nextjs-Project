"use client";

import { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-black/10 bg-white p-7 shadow-[0_30px_100px_-50px_rgba(0,0,0,0.25)] sm:p-10 lg:p-12"
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-signal-violet">
        Send us a message
      </span>

      <h2 className="mt-4 font-display text-4xl font-bold text-ink">
        Talk to our team
      </h2>

      <p className="mt-4 max-w-xl text-base leading-7 text-slate">
        Tell us about your project and a member of our team will get back to
        you within one business day.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">

        <Field
          label="Full Name"
          placeholder="e.g. Jane Smith"
        />

        <Field
          label="Business Email"
          placeholder="jane@company.com"
          type="email"
        />

        <Field
          label="Phone Number"
          placeholder="+1 555 000 0000"
        />

        <Field
          label="Company Name"
          placeholder="Acme Corporation"
        />

      </div>

      <div className="mt-6">
        <label className="text-sm font-semibold uppercase tracking-wide text-ink">
          Subject
        </label>

        <select className="mt-3 w-full rounded-xl border border-black/10 bg-[#f8f9fc] px-5 py-4 text-sm outline-none transition focus:border-signal-violet">
          <option>Select a topic</option>
          <option>Product Engineering</option>
          <option>AI / ML</option>
          <option>Cloud Engineering</option>
          <option>Data Engineering</option>
          <option>UI/UX</option>
          <option>Consulting</option>
        </select>
      </div>

      <div className="mt-6">
        <label className="text-sm font-semibold uppercase tracking-wide text-ink">
          Message
        </label>

        <textarea
          rows={6}
          placeholder="Tell us about your project, challenge, or question..."
          className="mt-3 w-full resize-none rounded-xl border border-black/10 bg-[#f8f9fc] px-5 py-4 text-sm outline-none transition focus:border-signal-violet"
        />
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-slate">
        <input
          type="checkbox"
          className="mt-1 accent-signal-violet"
        />

        <span>
          I agree to receive newsletters and updates from STARFII.
        </span>
      </label>

      <button
        type="submit"
        className="mt-8 rounded-full bg-signal-gradient px-8 py-3.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(108,76,241,0.55)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_rgba(108,76,241,0.65)]"
      >
        Send Message
      </button>
    </form>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold uppercase tracking-wide text-ink">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="mt-3 w-full rounded-xl border border-black/10 bg-[#f8f9fc] px-5 py-4 text-sm outline-none transition placeholder:text-black/30 focus:border-signal-violet focus:bg-white"
      />
    </div>
  );
}