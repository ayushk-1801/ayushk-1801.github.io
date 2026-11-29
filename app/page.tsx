import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

const experience = [
  {
    company: "Company Name",
    role: "Your job title",
    dates: "2026 — Present",
    location: "(Remote)",
  },
  {
    company: "Previous Company",
    role: "Previous job title",
    dates: "2023 — 2026",
    location: "City, Country",
  },
] as const;

const education = [
  {
    institution: "School or University",
    program: "Degree or field of study",
    dates: "Years attended",
  },
] as const;

const projects = [
  {
    name: "Distributed Search Engine",
    description: "Sharded search in Go with etcd, Redis, and Bleve.",
    detail: "28ms p99 at 7K+ QPS over 24K docs",
    href: "https://github.com/yourusername/distributed-search-engine",
  },
  {
    name: "Diffo",
    description: "Basically Git, but for your Postgres schemas.",
    detail: "Commit DAG, deterministic ancestry, proper merges",
    href: "https://github.com/yourusername/diffo",
  },
] as const;

const achievements = [
  {
    title: "Hackathon finalist",
    description: "Built a team prototype selected among the top projects.",
    year: "2025",
  },
  {
    title: "Open-source contribution",
    description: "Merged a reliability improvement into a developer tool.",
    year: "2024",
  },
  {
    title: "Cloud certification",
    description: "AWS Certified Cloud Practitioner.",
    year: "2024",
  },
] as const;

const socials = [
  { label: "GitHub", value: "@ayushk-1801", href: "https://github.com/ayushk-1801" },
  { label: "X", value: "@yourusername", href: "https://x.com/yourusername" },
  { label: "LinkedIn", value: "your-name", href: "https://linkedin.com/in/your-name" },
  { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
  { label: "Resume", value: "View PDF", href: "/resume.pdf" },
] as const;

export default function Home() {
  return (
    <>
      <Link
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        href="#main-content"
      >
        Skip to content
      </Link>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6 sm:pb-24" id="main-content" tabIndex={-1}>
        <section aria-labelledby="home-title" className="pt-9 sm:pt-10" id="home">
          <h1
            className="max-w-[28rem] text-pretty text-2xl leading-snug tracking-tight"
            id="home-title"
          >
            <span className="text-muted-foreground">Hey, I’m a </span>
            software engineer, systems thinker, and builder.
          </h1>
        </section>

        <section aria-label="Introduction" className="mt-12 flex max-w-prose flex-col gap-4 text-base leading-6 sm:mt-20">
          <p>
            Right now I’m focused on building useful things and making the
            systems behind them work well. Lately, that means spending time
            across product engineering, infrastructure, and developer tools.
          </p>
          <p>
            The details matter to me: clear interfaces, dependable systems, and
            code that’s easy for the next person to understand. I like work that
            asks for both careful thinking and a little curiosity.
          </p>
          <p>
            Outside of work, I’m usually learning something new, writing down
            ideas, or looking for a better way to explain a complicated thing.
          </p>
        </section>

        <section aria-labelledby="work-title" className="mt-12 sm:mt-20" id="work">
          <h2 className="mb-6 text-lg font-normal" id="work-title">
            Experience
          </h2>
          <ul className="flex flex-col gap-8">
            {experience.map(({ company, role, dates, location }) => (
              <li className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6" key={company}>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold">{company}</h3>
                  <p className="text-sm leading-5 text-muted-foreground">{role}</p>
                </div>
                <div className="shrink-0 self-end text-right text-sm leading-5 text-muted-foreground sm:self-auto">
                  <p className="tabular-nums">{dates}</p>
                  {location && <p>{location}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="education-title" className="mt-12 sm:mt-20" id="education">
          <h2 className="mb-6 text-lg font-normal" id="education-title">
            Education
          </h2>
          <ul className="flex flex-col gap-8">
            {education.map(({ institution, program, dates }) => (
              <li className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6" key={institution}>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold">{institution}</h3>
                  <p className="text-sm leading-5 text-muted-foreground">{program}</p>
                </div>
                <p className="shrink-0 text-right text-sm leading-5 text-muted-foreground tabular-nums">
                  {dates}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="projects-title" className="mt-12 sm:mt-20" id="projects">
          <h2 className="mb-6 text-lg font-normal" id="projects-title">
            Projects
          </h2>
          <ul className="flex flex-col divide-y divide-border border-b border-border">
            {projects.map(({ name, description, detail, href }) => (
              <li className="py-5 first:pt-0 last:pb-4" key={name}>
                <div className="min-w-0 max-w-prose">
                  <Link
                    className="group inline-flex max-w-full flex-wrap items-center gap-x-1.5 text-base font-semibold"
                    href={href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 text-muted-foreground motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </Link>
                  <p className="mt-1 text-base leading-6">{description}</p>
                  <p className="mt-0.5 text-sm leading-5 tabular-nums text-muted-foreground">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="achievements-title" className="mt-12 sm:mt-20" id="achievements">
          <h2 className="mb-6 text-lg font-normal" id="achievements-title">
            Achievements
          </h2>
          <ul className="flex flex-col gap-8">
            {achievements.map(({ title, description, year }) => (
              <li className="flex items-start justify-between gap-4" key={title}>
                <div className="min-w-0 max-w-prose">
                  <h3 className="text-base font-medium">{title}</h3>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
                </div>
                <span className="shrink-0 pt-0.5 text-sm tabular-nums text-muted-foreground">
                  {year}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-12 pb-24 sm:mt-20" id="contact">
          <ul aria-label="Social and resume links" className="flex flex-col gap-2.5">
            {socials.map(({ label, value, href }) => (
              <li className="flex min-w-0 items-baseline gap-3 text-sm sm:gap-4" key={label}>
                <span className="shrink-0 text-muted-foreground">{label}</span>
                <span
                  aria-hidden="true"
                  className="relative top-[-0.25em] min-w-3 flex-1 border-b border-dotted border-border sm:min-w-4"
                />
                <Link
                  className="min-w-0 max-w-[65%] break-all text-right underline decoration-border underline-offset-4 hover:decoration-foreground sm:break-normal"
                  href={href}
                  {...(href.startsWith("https://")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {value}
                </Link>
              </li>
            ))}
          </ul>
        </footer>
      </main>
    </>
  );
}
