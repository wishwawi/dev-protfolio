import React from "react";

const techSkills = [
    {
        title: "Frontend",
        chips: [
            "React 19",
            "Next.js 15",
            "React Compiler",
            "TypeScript",
            "Tailwind v4",
            "Radix UI",
        ],
    },
    {
        title: "Backend & APIs",
        chips: ["Node.js", "Express", "tRPC", "REST", "GraphQL", "PostgreSQL", "MongoDB"],
    },
    {
        title: "Quality & DX",
        chips: ["Playwright", "Cypress", "Vitest", "ESLint", "Prettier", "Storybook"],
    },
    {
        title: "DevOps & Cloud",
        chips: ["AWS", "Vercel", "Docker", "CI/CD", "GitHub Actions", "Cloudflare"],
    },
    {
        title: "Data & Analytics",
        chips: ["Postgres JSONB", "Redis", "Prisma", "ETL basics", "Event instrumentation"],
    },
    {
        title: "Practices",
        chips: ["Accessibility", "Performance budgets", "Design systems", "SEO", "Observability", "Pairing"],
    },
];

export function Skills() {
    return (
        <section className="glass-panel rounded-3xl p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Technical Skills</p>
                    <h2 className="text-2xl font-semibold">Toolbox I reach for</h2>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-emerald-100">
                    React • Next.js • Node.js
                </span>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {techSkills.map((bucket) => (
                    <div
                        key={bucket.title}
                        className="rounded-2xl border border-white/5 bg-white/5 p-4 shadow-sm"
                    >
                        <p className="text-sm font-semibold text-white">{bucket.title}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {bucket.chips.map((chip) => (
                                <span
                                    key={chip}
                                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-100/85"
                                >
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
