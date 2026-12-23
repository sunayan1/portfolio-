import { LaptopSketch } from "@/components/illustrations/StudyArt";
import { TextLink } from "@/components/ui/TextLink";
import { education } from "@/data/education";
import { personal } from "@/data/personal";
import { skillGroups } from "@/data/skills";
import { usePageMeta } from "@/lib/usePageMeta";

const interests = [
  "Language technology for low-resource languages",
  "Retrieval systems that stay inspectable from ingestion to answer",
  "Quantum-classical methods for retrieval research",
  "Neural network fundamentals, from backpropagation to transformers",
];

export function AboutPage() {
  usePageMeta(
    "About | Sunayan Duwal",
    "About Sunayan Duwal, a computer engineering undergraduate at Khwopa College of Engineering, with education, technical skills, and research interests.",
  );

  return (
    <>
      <section data-section-tone="cream" className="surface tone-cream pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="wrap grid grid-cols-12 items-end gap-x-6 gap-y-12">
          <div className="col-span-12 md:col-span-7">
            <h1 className="display text-[clamp(4rem,13vw,13rem)] leading-[0.84] tracking-[-0.05em]">About</h1>
            <p className="mt-10 max-w-[30ch] text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.2] tracking-[-0.01em] font-semibold">
              {personal.statement}
            </p>
          </div>
          <div className="col-span-12 md:col-span-5 md:-mb-10">
            <LaptopSketch className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section data-section-tone="cream" className="surface tone-cream pb-24 md:pb-32">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <h2 className="display text-[2.2rem] leading-[1]">Background</h2>
          </div>
          <div className="col-span-12 space-y-6 text-[1.1rem] leading-[1.7] md:col-span-7 md:col-start-6">
            {personal.background.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="max-w-[60ch]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section data-section-tone="cream" className="surface tone-cream border-t rule py-20 md:py-28">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <h2 className="display text-[2.2rem] leading-[1]">Education</h2>
          </div>
          <div className="col-span-12 md:col-span-8">
            {education.map((entry) => (
              <div key={entry.institution}>
                <p className="display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.05]">{entry.institution}</p>
                <p className="mt-3 text-lg font-semibold">{entry.degree}</p>
                <p className="muted">{entry.period}</p>
                <p className="hand mt-8 text-[1.6rem]">Relevant coursework</p>
                <ul className="mt-3 grid gap-x-10 gap-y-1 sm:grid-cols-2">
                  {entry.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-section-tone="cream" className="surface tone-cream border-t rule py-20 md:py-28">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <h2 className="display text-[2.2rem] leading-[1]">Technical skills</h2>
            <p className="mt-6 max-w-[30ch] muted">
              Grouped by how I have used them in projects and coursework, not by how long I have used them.
            </p>
          </div>
          <dl className="col-span-12 grid gap-x-10 gap-y-10 md:col-span-8 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <dt className="hand text-[1.7rem]">{group.label}</dt>
                <dd className="mt-2 leading-[1.7]">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section data-section-tone="cream" className="surface tone-cream border-t rule py-20 md:py-28">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <h2 className="display text-[2.2rem] leading-[1]">Interests</h2>
          </div>
          <ul className="col-span-12 md:col-span-8">
            {interests.map((item) => (
              <li key={item} className="border-b rule py-5 text-[1.3rem] leading-snug md:text-[1.6rem]">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap mt-16 flex flex-wrap gap-x-10 gap-y-4 text-lg">
          <TextLink to="/projects">See the projects</TextLink>
          <TextLink to="/experience">Experience</TextLink>
          <TextLink to="/contact">Contact</TextLink>
        </div>
      </section>
    </>
  );
}
