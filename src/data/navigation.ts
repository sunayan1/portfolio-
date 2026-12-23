import type { NavItem, Tone } from "@/types/content";

export const navigation: NavItem[] = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

// Background tone of the footer for each route. Each page also marks its own
// sections with data-section-tone so the header can adapt as you scroll.
export const routeTone: Record<string, Tone> = {
  "/": "burgundy",
  "/about": "cream",
  "/projects": "black",
  "/experience": "cream",
  "/contact": "burgundy",
};
