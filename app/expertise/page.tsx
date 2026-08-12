import PageHero from "@/components/PageHero";

const expertise = [
  "Artificial Intelligence",
  "Generative AI & LLM",
  "Cloud Engineering",
  "Data Engineering",
  "Cybersecurity",
  "SaaS Engineering",
  "Healthcare Technology",
  "Automotive Technology",
  "FinTech",
  "Enterprise Software",
  "DevOps",
  "Quality Engineering",
];

export default function ExpertisePage() {
  return (
    <main className="min-h-screen bg-[#171717] text-white">
      <PageHero
        eyebrow="EXPERTISE"
        title="Deep Engineering Expertise"
        description="Our multidisciplinary teams bring together product, design, cloud, AI, data and engineering expertise to build technology that lasts."
      />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, index) => (
            <div
              key={item}
              className="group relative overflow-hidden border border-white/10 bg-[#1C1C1C] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#8B5CF6]/50"
            >
              <span className="font-mono text-xs text-white/25">
                {(index + 1).toString().padStart(2, "0")}
              </span>

              <h2 className="mt-10 font-display text-xl font-bold uppercase">
                {item}
              </h2>

              <div className="mt-8 h-px w-8 bg-[#8B5CF6] transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}