import { TextLink } from "@/components/ui/TextLink";
import { usePageMeta } from "@/lib/usePageMeta";

export function NotFoundPage() {
  usePageMeta("Page not found | Sunayan Duwal", "The page you requested does not exist.");

  return (
    <section data-section-tone="cream" className="surface tone-cream pt-40 pb-40">
      <div className="wrap">
        <h1 className="display text-[clamp(4rem,14vw,14rem)] leading-[0.82] tracking-[-0.05em]">Not found</h1>
        <p className="mt-10 max-w-[40ch] text-xl leading-[1.5]">
          This page does not exist. Start from the home page, or go straight to the projects.
        </p>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-lg">
          <TextLink to="/">Home</TextLink>
          <TextLink to="/projects">Projects</TextLink>
        </div>
      </div>
    </section>
  );
}
