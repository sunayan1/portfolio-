import type { Project } from "@/types/content";
import { ProjectArt } from "@/components/illustrations/ProjectArt";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/utils/cn";

interface ProjectShowcaseProps {
  project: Project;
  index: number;
}

/**
 * One project in the alternating editorial showcase. Artwork and text swap sides
 * on each row, and the vertical alignment varies so the rows do not repeat exactly.
 * On small screens the artwork stacks above the text.
 */
export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const flipped = index % 2 === 1;
  const alignment = ["md:self-start", "md:self-center", "md:self-end"][index % 3];
  const meta = [project.year, project.status].filter(Boolean).join(", ");

  return (
    <article
      id={project.slug}
      data-section-tone="black"
      className="surface tone-black scroll-mt-24 border-t rule py-20 md:py-28"
    >
      <div className="wrap grid grid-cols-12 items-start gap-x-6 gap-y-12">
        <div className={cn("col-span-12 md:col-span-7", flipped ? "md:col-start-6 md:row-start-1" : "")}>
          <ProjectArt art={project.art} />
        </div>

        <div
          className={cn(
            "col-span-12 md:col-span-5",
            alignment,
            flipped ? "md:col-start-1 md:row-start-1 md:pr-4" : "md:col-start-8 md:pl-2",
          )}
        >
          {meta && <p className="muted text-[0.98rem]">{meta}</p>}
          <h2 className="display mt-3 text-[clamp(2.4rem,4.8vw,4.8rem)] leading-[0.92] tracking-[-0.04em] break-words">
            {project.title}
          </h2>
          <p className="mt-4 text-lg leading-snug muted">{project.subtitle}</p>

          <p className="mt-8 text-[1.08rem] leading-[1.6]">{project.summary}</p>

          <dl className="mt-10 space-y-7">
            <div>
              <dt className="hand text-[1.7rem]">The problem</dt>
              <dd className="mt-1 max-w-[52ch] leading-[1.6]">{project.problem}</dd>
            </div>
            <div>
              <dt className="hand text-[1.7rem]">The approach</dt>
              <dd className="mt-1 max-w-[52ch] leading-[1.6]">{project.approach}</dd>
            </div>
            <div>
              <dt className="hand text-[1.7rem]">Highlights</dt>
              <dd className="mt-1">
                <ul className="max-w-[52ch] space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="leading-[1.55]">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <p className="mt-10 text-[0.98rem] leading-[1.7]">
            <span className="font-semibold">Technologies: </span>
            {project.technologies.join(", ")}
          </p>

          {project.repoUrl && (
            <div className="mt-8">
              <TextLink href={project.repoUrl}>View on GitHub</TextLink>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
