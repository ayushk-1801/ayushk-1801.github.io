import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import portfolio from "@/data/portfolio.json";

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
            <span className="text-muted-foreground">{portfolio.profile.headlineLead} </span>
            {portfolio.profile.role.toLowerCase()}.
          </h1>
        </section>

        {portfolio.profile.introduction.length > 0 && (
          <section aria-label="Introduction" className="mt-12 flex w-full flex-col gap-4 text-base leading-6 sm:mt-20">
            {portfolio.profile.introduction.map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split(/(IBM|IIIT Delhi)/g).map((part, index) => {
                  const href =
                    part === "IBM"
                      ? "https://www.ibm.com/"
                      : part === "IIIT Delhi"
                        ? "https://iiitd.ac.in/"
                        : undefined;

                  return href ? (
                    <Link
                      className="font-semibold underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
                      href={href}
                      key={`${part}-${index}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {part}
                    </Link>
                  ) : (
                    part
                  );
                })}
              </p>
            ))}
          </section>
        )}

        {portfolio.experience.length > 0 && (
          <section aria-labelledby="work-title" className="mt-12 sm:mt-20" id="work">
            <h2 className="mb-6 text-lg font-normal" id="work-title">
              Experience
            </h2>
            <ul className="flex flex-col gap-8">
              {portfolio.experience.map(({ company, role, dates, location }) => (
                <li className="grid grid-cols-[minmax(0,1fr)_minmax(7rem,40%)] items-start gap-x-4 gap-y-2 sm:flex sm:flex-row sm:justify-between sm:gap-6" key={company}>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold">{company}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{role}</p>
                  </div>
                  <div className="min-w-0 text-right text-sm leading-5 text-muted-foreground sm:shrink-0">
                    <p className="tabular-nums">{dates}</p>
                    {location && <p className="mt-1">{location}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {portfolio.education.length > 0 && (
          <section aria-labelledby="education-title" className="mt-12 sm:mt-20" id="education">
            <h2 className="mb-6 text-lg font-normal" id="education-title">
              Education
            </h2>
            <ul className="flex flex-col gap-8">
              {portfolio.education.map(({ institution, program, dates }) => (
                <li className="grid grid-cols-[minmax(0,1fr)_minmax(7rem,40%)] items-start gap-x-4 gap-y-2 sm:flex sm:flex-row sm:items-start sm:justify-between sm:gap-6" key={institution}>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold">{institution}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{program}</p>
                  </div>
                  <p className="min-w-0 text-right text-sm leading-5 text-muted-foreground tabular-nums sm:shrink-0">
                    {dates}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {portfolio.projects.length > 0 && (
          <section aria-labelledby="projects-title" className="mt-12 sm:mt-20" id="projects">
            <h2 className="mb-6 text-lg font-normal" id="projects-title">
              Projects
            </h2>
            <ul className="flex flex-col divide-y divide-border border-b border-border">
              {portfolio.projects.map(({ name, description, detail, href }) => (
                <li className="py-5 first:pt-0 last:pb-4" key={name}>
                  <div className="min-w-0">
                    {href ? (
                      <Link
                        className="inline-flex max-w-full flex-wrap items-center gap-x-1.5 text-base font-semibold underline decoration-border underline-offset-4 hover:decoration-foreground"
                        href={href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {name}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 text-muted-foreground"
                          strokeWidth={1.6}
                        />
                      </Link>
                    ) : (
                      <h3 className="text-base font-semibold">{name}</h3>
                    )}
                    <p className="mt-2 text-base leading-6">{description}</p>
                    {detail && <p className="mt-1 text-sm leading-5 tabular-nums text-muted-foreground">{detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {portfolio.achievements.length > 0 && (
          <section aria-labelledby="achievements-title" className="mt-12 sm:mt-20" id="achievements">
            <h2 className="mb-6 text-lg font-normal" id="achievements-title">
              Achievements
            </h2>
            <ul className="flex flex-col gap-8">
              {portfolio.achievements.map(({ title, description, year }) => (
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
        )}

        {portfolio.socials.length > 0 && (
          <footer className="mt-12 pb-24 sm:mt-20" id="contact">
            <ul aria-label="Social and resume links" className="flex flex-col gap-2.5">
              {portfolio.socials.map(({ label, value, href }) => (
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
        )}
      </main>
    </>
  );
}
