import { experience } from "@/data/experience";
import { usePageMeta } from "@/lib/usePageMeta";

export function ExperiencePage() {
  usePageMeta(
    "Experience | Sunayan Duwal",
    "Leadership and organising experience of Sunayan Duwal, including the NASA Space Apps Challenge, Hult Prize on-campus program, IEEE Student Branch, and the IT Club.",
  );

  return (
    <>
      <section data-section-tone="cream" className="surface tone-cream pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="display text-[clamp(4rem,14vw,14rem)] leading-[0.82] tracking-[-0.05em]">Experience</h1>
          <p className="mt-12 max-w-[50ch] text-xl leading-[1.5] md:ml-[42%]">
            Leadership and organising work across hackathons, student branches, and college events. Research work is covered under Projects.
          </p>
        </div>
      </section>

      <section data-section-tone="cream" className="surface tone-cream pb-28 md:pb-36">
        <div className="wrap">
          <ol className="border-t rule">
            {experience.map((entry) => (
              <li key={entry.role} className="grid gap-6 border-b rule py-14 md:grid-cols-12 md:gap-6">
                <p className="muted text-lg md:col-span-3">{entry.period}</p>
                <div className="md:col-span-9">
                  <h2 className="display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[0.95] tracking-[-0.04em]">
                    {entry.role}
                  </h2>
                  <p className="mt-3 text-lg font-semibold">{entry.organization}</p>
                  <ul className="mt-8 max-w-[64ch] space-y-4 leading-[1.65]">
                    {entry.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
