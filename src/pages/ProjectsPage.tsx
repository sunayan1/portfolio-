import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { projects } from "@/data/projects";
import { usePageMeta } from "@/lib/usePageMeta";

export function ProjectsPage() {
  usePageMeta(
    "Projects | Sunayan Duwal",
    "Six projects by Sunayan Duwal in NLP, retrieval-augmented generation, quantum-classical retrieval, and agent pipelines, with problems, approaches, and technologies.",
  );

  return (
    <>
      <section data-section-tone="black" className="surface tone-black pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="display text-[clamp(4.2rem,16vw,16rem)] leading-[0.8] tracking-[-0.055em]">Projects</h1>
          <div className="mt-12 grid gap-8 md:grid-cols-12">
            <p className="max-w-[48ch] text-xl leading-[1.5] md:col-span-7 md:col-start-6">
              Six projects in NLP, retrieval, and agent systems. Each entry covers the problem, the approach, and the
              technologies used. Results are listed only where a repository README or a paper draft documents them.
            </p>
          </div>
        </div>
      </section>

      {projects.map((project, index) => (
        <ProjectShowcase key={project.slug} project={project} index={index} />
      ))}
    </>
  );
}
