import Link from "next/link";
import { posts } from "../../data/posts";

export const dynamic = "force-static";

export default function BlogPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden text-foreground">
      <div className="absolute inset-0 grid-accent opacity-30" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-64 bg-gradient-to-b from-white/10 via-emerald-300/10 to-transparent blur-3xl" />

      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-14 sm:px-10 sm:pt-20">
        <header className="glass-panel rounded-3xl px-7 py-7 shadow-lg">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/80">Blog</p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Notes on building & ranking</h1>
              <p className="max-w-3xl text-pretty text-sm text-zinc-200/80 sm:text-base">
                Shipping logs, SEO playbooks, and performance fixes I lean on. Everything here comes from real client work
                and product launches.
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-emerald-100">
                <span className="rounded-full border border-white/10 px-3 py-1">React / Next.js</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Performance</span>
                <span className="rounded-full border border-white/10 px-3 py-1">SEO</span>
                <span className="rounded-full border border-white/10 px-3 py-1">DX & Observability</span>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:border-emerald-200/60"
            >
              ← Back to home
            </Link>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.title}
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/5 bg-white/5 p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200/50 hover:bg-white/10"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-emerald-200/80">
                  <span>{post.date}</span>
                  <span className="h-px w-8 bg-emerald-200/30" aria-hidden />
                  <span className="rounded-full bg-emerald-300/15 px-2 py-0.5 text-[11px] text-emerald-100">New</span>
                </div>
                <h2 className="text-2xl font-semibold text-white group-hover:text-emerald-50">{post.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-200/80">{post.summary}</p>
                <div className="flex flex-wrap gap-2">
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
              <a
                href={post.href}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
              >
                Read article <span className="text-base">↗</span>
              </a>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
