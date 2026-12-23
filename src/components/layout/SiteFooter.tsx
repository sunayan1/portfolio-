import { personal } from "@/data/personal";
import type { Tone } from "@/types/content";
import { cn } from "@/utils/cn";
import { TextLink } from "@/components/ui/TextLink";
import { toneClass } from "@/components/layout/SiteHeader";

export function SiteFooter({ tone }: { tone: Tone }) {
  return (
    <footer
      data-section-tone={tone}
      className={cn("surface border-t rule", toneClass[tone])}
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-10 text-[0.95rem]">
        <p>© {new Date().getFullYear()} {personal.name}</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <TextLink href={personal.github}>GitHub</TextLink>
          </li>
          <li>
            <TextLink href={personal.linkedin}>LinkedIn</TextLink>
          </li>
          <li>
            <TextLink to="/contact">Contact</TextLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
