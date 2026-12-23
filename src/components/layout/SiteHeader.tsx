import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation } from "@/data/navigation";
import { personal } from "@/data/personal";
import type { Tone } from "@/types/content";
import { cn } from "@/utils/cn";

export const toneClass: Record<Tone, string> = {
  cream: "tone-cream",
  black: "tone-black",
  burgundy: "tone-burgundy",
};

const ease = [0.2, 0.7, 0.1, 1] as const;

/**
 * Primary header. It reads the tone of whichever [data-section-tone] block sits
 * under the header line and recolours itself, so the navigation stays legible
 * over cream, black, and burgundy sections.
 */
export function SiteHeader() {
  const { pathname } = useLocation();
  const [tone, setTone] = useState<Tone>("cream");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = 44;
      let next: Tone = "cream";
      document.querySelectorAll<HTMLElement>("[data-section-tone]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          next = el.dataset.sectionTone as Tone;
        }
      });
      setTone(next);
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "surface fixed inset-x-0 top-0 z-40 transition-[background-color] duration-500",
          toneClass[tone],
          scrolled ? "" : "bg-transparent",
        )}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between md:h-24">
          <Link
            to="/"
            className="display text-[1.2rem] leading-none tracking-[-0.03em] md:text-[1.45rem]"
            aria-label="Sunayan Duwal, home"
          >
            Sunayan Duwal
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-10">
              {navigation.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className="hand-underline text-[0.98rem] font-semibold">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="hand-underline font-semibold md:hidden"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu key="mobile-menu" onClose={() => setMenuOpen(false)} returnFocusTo={toggleRef} />
        )}
      </AnimatePresence>
    </>
  );
}

interface MobileMenuProps {
  onClose: () => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}

/** Full-screen menu. Escape closes it, focus is trapped inside, and focus returns to the trigger. */
function MobileMenu({ onClose, returnFocusTo }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const origin = "calc(100% - 2.75rem) 2.25rem";

  useEffect(() => {
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("nav a")?.focus();

    const focusable = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      returnFocusTo.current?.focus();
    };
  }, [onClose, returnFocusTo]);

  return (
    <motion.div
      id="site-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-50 flex flex-col bg-burgundy text-cream"
      initial={reduce ? { opacity: 0 } : { clipPath: `circle(0px at ${origin})` }}
      animate={reduce ? { opacity: 1 } : { clipPath: `circle(150% at ${origin})` }}
      exit={reduce ? { opacity: 0 } : { clipPath: `circle(0px at ${origin})` }}
      transition={{ duration: reduce ? 0.01 : 0.6, ease }}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <Link to="/" onClick={onClose} className="display text-[1.2rem] leading-none">
          Sunayan Duwal
        </Link>
        <button type="button" onClick={onClose} className="hand-underline font-semibold">
          Close
        </button>
      </div>

      <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center">
        <ul>
          {navigation.map((item, index) => (
            <motion.li
              key={item.to}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.18 + index * 0.06, duration: 0.5, ease }}
            >
              <NavLink
                to={item.to}
                onClick={onClose}
                className="hand-underline display block py-1.5 text-[clamp(2.1rem,10vw,4.6rem)] leading-[1.02]"
              >
                {item.label}
              </NavLink>
            </motion.li>
          ))}
        </ul>
      </nav>

      <div className="wrap pb-10">
        <a
          href={`mailto:${personal.email}`}
          className="hand-underline break-anywhere text-base font-semibold"
        >
          {personal.email}
        </a>
      </div>
    </motion.div>
  );
}
