import { Link } from 'react-router-dom';
import {
  Brushstroke,
  EyeSketch,
  NetworkSketch,
} from '@/components/illustrations/HeroArt';
import {
  LaptopSketch,
  ContactSketch,
} from '@/components/illustrations/StudyArt';
import { TextLink } from '@/components/ui/TextLink';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { personal } from '@/data/personal';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { usePageMeta } from '@/lib/usePageMeta';

export function HomePage() {
  usePageMeta(
    'Sunayan Duwal | Computer Engineering Undergraduate',
    'Sunayan Duwal is a computer engineering undergraduate at Khwopa College of Engineering. Projects include hate speech detection for Romanized Nepali, retrieval-augmented generation pipelines, and a meeting intelligence agent.',
  );

  const [primary] = education;

  return (
    <>
      <section
        data-section-tone="cream"
        className="surface tone-cream relative pt-24 pb-16 md:pt-38 md:pb-22"
        aria-label="Introduction"
      >
        <div className="wrap">
          <div className="grid grid-cols-12 items-start gap-x-6">
            <p className="lede order-2 col-span-12 mt-10 max-w-[28ch] text-[1.25rem] leading-[1.45] md:order-1 md:col-span-4 md:mt-4 md:text-[1.35rem] lg:col-span-3">
              {personal.title} at {personal.institution}. I build language and
              retrieval systems in Python.
            </p>
            <div className="hidden md:col-span-6 md:col-start-7 md:row-start-1 md:flex md:justify-end">
              <NetworkSketch className="h-auto w-[min(100%,270px)]" />
            </div>
          </div>

          <h1 className="display mt-8 text-[clamp(2.6rem,10.5vw,12rem)] leading-[0.84] tracking-[-0.045em] md:mt-8">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="rise block">SUNAYAN</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em] text-right md:pr-[5%]">
              <span className="rise block" style={{ animationDelay: '0.12s' }}>
                <EyeSketch
                  className="mr-[0.08em] inline-block h-[0.5em] w-[0.82em] align-[0.02em]"
                  style={{ overflow: 'visible' }}
                />
                DUWAL
              </span>
            </span>
          </h1>

          <div className="mt-5 ml-[4%] w-[92%] text-burgundy md:mt-3 md:ml-[8%] md:w-[84%]">
            <Brushstroke className="block h-[clamp(18px,3vw,46px)] w-full" />
          </div>

          <p className="fade-note hand mt-6 text-[1.75rem] md:mt-8 md:text-[2.5rem]">
            {primary.institution}, {primary.period.replace(' – ', ' to ')}
          </p>
        </div>
      </section>

      <section
        data-section-tone="cream"
        className="surface tone-cream pt-12 pb-24 md:pt-16 md:pb-40"
        aria-labelledby="about-preview-title"
      >
        <div className="wrap grid grid-cols-12 items-start gap-x-6 gap-y-14">
          <div className="col-span-12 md:col-span-7 lg:col-span-6">
            <h2
              id="about-preview-title"
              className="display text-[clamp(2.6rem,6vw,6.2rem)] leading-[0.95] tracking-[-0.04em]"
            >
              Language models, documents, and the systems around them.
            </h2>
            <p className="mt-10 max-w-[38ch] text-[1.2rem] leading-[1.5] md:text-[1.4rem]">
              {personal.statement}
            </p>
            <p className="mt-6 max-w-[58ch]">{personal.background[0]}</p>
            <div className="mt-10">
              <TextLink to="/about" className="text-lg">
                About me
              </TextLink>
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 md:col-start-8 md:-mt-12 lg:col-start-8">
            <LaptopSketch className="h-auto w-full" />
          </div>
        </div>

        <div className="wrap mt-24 grid gap-12 border-t rule pt-12 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="display text-[2rem]">Education</h3>
            <p className="mt-4 text-lg font-semibold">{primary.degree}</p>
            <p className="muted">{primary.institution}</p>
            <p className="muted">{primary.period}</p>
          </div>
          <div>
            <h3 className="display text-[2rem]">Skills</h3>
            <ul className="mt-4 space-y-2">
              {skillGroups.slice(0, 3).map((group) => (
                <li key={group.label}>
                  <span className="font-semibold">{group.label}: </span>
                  {group.items.slice(0, 4).join(', ')}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="display text-[2rem]">Continuous learning</h3>
            <p className="mt-4">
              Neural network fundamentals, from backpropagation and autograd to
              transformers built from scratch.
            </p>
            <div className="mt-6">
              <TextLink to="/about">Full skills and education</TextLink>
            </div>
          </div>
        </div>
      </section>

      <section
        data-section-tone="black"
        className="surface tone-black py-24 md:py-36"
        aria-labelledby="projects-preview-title"
      >
        <div className="wrap">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2
              id="projects-preview-title"
              className="display text-[clamp(4.2rem,14vw,14rem)] leading-[0.8] tracking-[-0.055em]"
            >
              Projects
            </h2>
            <p className="max-w-[34ch] text-lg muted">
              Six projects, from a classifier for Romanized Nepali to a meeting
              agent that writes to Notion.
            </p>
          </div>

          <ul className="mt-16 border-t rule">
            {projects.map((project) => (
              <li key={project.slug} className="border-b rule">
                <Link
                  to="/projects"
                  className="hand-group grid gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-6 md:py-8"
                >
                  <span className="display text-[clamp(1.9rem,4.4vw,3.8rem)] leading-[1] md:col-span-7">
                    <span className="hand-underline">{project.title}</span>
                  </span>
                  <span className="muted md:col-span-1">{project.year}</span>
                  <span className="muted md:col-span-4 md:text-right">
                    {project.technologies.slice(0, 3).join(', ')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <TextLink to="/projects" className="text-lg">
              All projects
            </TextLink>
          </div>
        </div>
      </section>

      <section
        data-section-tone="cream"
        className="surface tone-cream py-24 md:py-36"
        aria-label="Experience"
      >
        <div className="wrap">
          <h2 className="display text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-[-0.04em]">
            Experience
          </h2>
          <ul className="mt-12 border-t rule">
            {experience.map((entry) => (
              <li
                key={entry.role}
                className="grid gap-2 border-b rule py-7 md:grid-cols-[9rem_1fr] md:gap-8"
              >
                <p className="muted">{entry.period}</p>
                <div>
                  <p className="display text-[1.6rem] leading-tight">
                    {entry.role}
                  </p>
                  <p className="mt-1">{entry.organization}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <TextLink to="/experience" className="text-lg">
              Full experience
            </TextLink>
          </div>
        </div>
      </section>

      <section
        data-section-tone="burgundy"
        className="surface tone-burgundy py-24 md:py-36"
        aria-labelledby="contact-title"
      >
        <div className="wrap grid gap-14 md:grid-cols-12 md:gap-x-6">
          <div className="md:col-span-7">
            <h2
              id="contact-title"
              className="display text-[clamp(3.4rem,10vw,10rem)] leading-[0.84] tracking-[-0.05em]"
            >
              Contact
            </h2>
            <p className="mt-8 max-w-[40ch] text-lg muted">
              Email is the quickest way to reach me. WhatsApp, LinkedIn, and
              GitHub are listed below.
            </p>
            <a
              href={`mailto:${personal.email}`}
              className="hand-underline display break-anywhere mt-10 block text-[clamp(1.3rem,4.6vw,4.2rem)] leading-tight"
            >
              {personal.email}
            </a>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <ContactSketch className="h-auto w-full max-w-[320px]" />
          </div>
        </div>

        <ul className="wrap mt-20 grid gap-x-10 md:grid-cols-3">
          <ContactRow
            label="WhatsApp"
            value="Message on WhatsApp"
            href={`https://wa.me/${personal.whatsappNumber}`}
          />
          <ContactRow
            label="LinkedIn"
            value="Profile"
            href={personal.linkedin}
          />
          <ContactRow label="GitHub" value="sunayan1" href={personal.github} />
        </ul>
      </section>
    </>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <li className="border-t rule py-6">
      <p className="text-[0.95rem] font-semibold">{label}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="hand-underline display mt-2 inline-block text-[1.9rem] leading-tight"
      >
        {value}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}
