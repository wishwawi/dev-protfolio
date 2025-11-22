import React from "react";

const timeline = [
    {
        period: "Oct 2023 — Present",
        role: "Software Engineer · Autoleague X (Remote)",
        summary:
            "Full-stack shipping with Next.js, TypeScript, Node, integrating product features across web and mobile surfaces.",
    },
    {
        period: "Nov 2021 — Oct 2023",
        role: "Software Engineer · :Different (Colombo)",
        summary:
            "Built and maintained real-estate web/mobile apps using React, Node, and MongoDB for landlords and tenants.",
    },
    {
        period: "May 2021 — Oct 2021",
        role: "Intern Data Scientist · Rhino Partners (Singapore)",
        summary:
            "Applied data analysis and ML skills during internship; contributed to experimentation and insights.",
    },
];

export function Timeline() {
    return (
        <section className="glass-panel lazy-section rounded-3xl p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Recent Chapters</p>
                    <h2 className="text-2xl font-semibold">Where I&apos;ve been focused</h2>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-emerald-100">Autoleague X · :Different</span>
            </div>
            <div className="relative mt-6 space-y-4 pl-6">
                <div className="absolute left-3 top-0 bottom-0 w-px bg-white/10" aria-hidden />
                {timeline.map((item) => (
                    <div
                        key={item.period}
                        className="group relative rounded-2xl border border-white/5 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-emerald-200/40 hover:bg-white/10"
                    >
                        <span className="absolute -left-4 top-4 h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_0_4px_rgba(124,243,198,0.15)]" />
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200/80">
                            {item.period}
                        </p>
                        <p className="mt-2 text-base font-semibold text-white">{item.role}</p>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-200/80">{item.summary}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
