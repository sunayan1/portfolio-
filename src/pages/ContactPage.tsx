import { ContactSketch } from "@/components/illustrations/StudyArt";
import { personal } from "@/data/personal";
import { usePageMeta } from "@/lib/usePageMeta";

const methods = [
  {
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
    external: false,
  },
  {
    label: "WhatsApp",
    value: "Message on WhatsApp",
    href: `https://wa.me/${personal.whatsappNumber}`,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sunayan-duwal",
    href: personal.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/sunayan1",
    href: personal.github,
    external: true,
  },
];

export function ContactPage() {
  usePageMeta(
    "Contact | Sunayan Duwal",
    "Contact Sunayan Duwal by email, WhatsApp, LinkedIn, or GitHub.",
  );

  return (
    <>
      <section data-section-tone="burgundy" className="surface tone-burgundy pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="wrap grid grid-cols-12 items-end gap-x-6 gap-y-12">
          <h1 className="display col-span-12 text-[clamp(4.4rem,18vw,18rem)] leading-[0.8] tracking-[-0.06em] md:col-span-8">
            Contact
          </h1>
          <div className="col-span-12 md:col-span-4">
            <ContactSketch className="h-auto w-full max-w-[300px]" />
          </div>
        </div>
        <div className="wrap mt-14">
          <p className="max-w-[40ch] text-[clamp(1.2rem,2.2vw,1.8rem)] leading-[1.35] md:ml-[40%]">
            Email is the quickest way to reach me. Use WhatsApp for a short message, or LinkedIn and GitHub to look at
            my background and code first.
          </p>
        </div>
      </section>

      <section data-section-tone="burgundy" className="surface tone-burgundy pb-28 md:pb-36">
        <div className="wrap">
          <ul className="border-t rule">
            {methods.map((method) => (
              <li key={method.label} className="grid gap-3 border-b rule py-9 md:grid-cols-12 md:items-baseline md:gap-6">
                <p className="text-[1rem] font-semibold md:col-span-3">{method.label}</p>
                <a
                  href={method.href}
                  {...(method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="hand-underline display break-anywhere leading-[1.05] text-[clamp(1.6rem,4.2vw,4rem)] md:col-span-9"
                >
                  {method.value}
                  {method.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
