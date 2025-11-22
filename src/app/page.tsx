import Link from "next/link";
import { posts } from "../data/posts";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { Timeline } from "../components/Timeline";

// Force static generation for fastest delivery (no runtime data needed)
export const dynamic = "force-static";

const skills = [
  {
    name: "Frontend",
    items: ["React", "Next.js/App Router", "TypeScript", "Tailwind v4"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
  },
  {
    name: "Quality",
    items: ["Playwright", "Vitest", "Cypress", "Screener"],
  },
  {
    name: "Cloud",
    items: ["AWS", "Docker", "Git/GitHub", "CI/CD"],
  },
];

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden text-foreground">
      <div className="absolute inset-0 grid-accent opacity-30" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-64 bg-gradient-to-b from-white/10 via-emerald-300/10 to-transparent blur-3xl" />

      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-20 pt-14 sm:px-10 sm:pt-20">
        <Hero />

        <Projects />

        <section className="glass-panel lazy-section rounded-3xl p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Custom Web Development</p>
              <h2 className="text-2xl font-semibold">Speed-optimized builds for your business</h2>
            </div>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-emerald-100">Next.js · Performance</span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <ul className="space-y-2 text-sm text-zinc-200/85">
              <li>• Bespoke sites/apps with Next.js, React, and TypeScript</li>
              <li>• Performance-first: Core Web Vitals, image/CDN strategy, code split</li>
              <li>• Accessibility baked in (WCAG-aware components, keyboard flows)</li>
              <li>• Integrations: forms, auth, payments, analytics, marketing pixels</li>
              <li>• Deploy + observe: Vercel/AWS, logging, error tracking, uptime</li>
            </ul>
            <div className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="text-sm text-zinc-200/85">
                Need a fast, custom site? I design, build, and tune for speed so you convert better—then ship with monitoring so it stays fast.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="mailto:vishwa.builds@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-emerald-200"
                >
                  Start a build
                  <span className="text-base">↗</span>
                </a>
                <a
                  href="https://cal.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:border-emerald-200/60"
                >
                  Discuss scope
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="glass-panel lazy-section rounded-3xl p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Notes & Articles</p>
              <h2 className="text-2xl font-semibold">Fresh from the blog</h2>
            </div>
            <Link
              href="/blog"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:border-emerald-200/60"
            >
              View all posts <span className="text-sm">→</span>
            </Link>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.title}
                className="group flex flex-col justify-between rounded-2xl border border-white/5 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-emerald-200/50 hover:bg-white/10"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-emerald-200/80">
                    <span>{post.date}</span>
                    <span className="rounded-full bg-emerald-300/15 px-2 py-0.5 text-[11px] text-emerald-100">
                      New
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-emerald-50">{post.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-200/80">{post.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-100/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={post.href}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                >
                  Read article <span className="text-base">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="glass-panel lazy-section rounded-3xl p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">SEO Services</p>
              <h2 className="text-2xl font-semibold">I can do this for your website</h2>
            </div>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-emerald-100">Audits · On-page · Local</span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <ul className="space-y-2 text-sm text-zinc-200/85">
              <li>• Competitive SEO audit (technical, content, backlinks, SERP landscape)</li>
              <li>• On-page SEO: keyword mapping, titles/meta, schema, internal links</li>
              <li>• Page speed fixes: Core Web Vitals, image optimization, code splitting</li>
              <li>• Local SEO/GBP: category tuning, reviews plan, citation cleanup</li>
              <li>• Content briefs & blog/articles targeting intent-driven keywords</li>
            </ul>
            <div className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="text-sm text-zinc-200/85">
                Need rankings like Alee Bridals? I can run a full audit, prioritize fixes, and execute on-page + local SEO to move you up.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="mailto:vishwa.builds@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-emerald-200"
                >
                  Request SEO audit
                  <span className="text-base">↗</span>
                </a>
                <a
                  href="https://cal.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:border-emerald-200/60"
                >
                  Book a call
                </a>
              </div>
            </div>
          </div>
        </section>

        <Timeline />

        <Skills />

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass-panel lazy-section rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">About</p>
            <h2 className="mt-2 text-2xl font-semibold">Principles</h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-200/85">
              <li>• Ship fast, but guard performance budgets early.</li>
              <li>• Design accessible interactions; measure with real users.</li>
              <li>• Observability is part of DX—dashboards ship with features.</li>
              <li>• Great teams outlast great code. Mentor and document.</li>
            </ul>
          </div>

          <div className="glass-panel lazy-section rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Stack</p>
            <h2 className="mt-2 text-2xl font-semibold">Capabilities</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-zinc-200/85">
              {skills.map((skill) => (
                <div key={skill.name} className="rounded-2xl border border-white/5 bg-white/5 p-3">
                  <p className="text-sm font-semibold text-white">{skill.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-200/80">
                    {skill.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="glass-panel lazy-section relative overflow-hidden rounded-3xl p-7">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-300/20 blur-3xl" aria-hidden />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Let&apos;s collaborate</p>
              <h2 className="text-2xl font-semibold">Have a product idea or a team that needs a closer?</h2>
              <p className="mt-2 max-w-xl text-sm text-zinc-200/80">
                Tell me about the users, your constraints, and when you need it live. I bring calm delivery, crisp UI, and
                telemetry baked in from day one.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:vishwa.builds@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-emerald-200"
              >
                Email me
                <span className="text-base">↗</span>
              </a>
              <a
                href="https://cal.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:border-emerald-200/60"
              >
                Schedule time
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
