import React from "react";

const projects = [
    {
        title: "Alee Bridals Local SEO",
        blurb:
            "Organic local search campaign for a Kandy bridal salon: on-page fixes, keyword mapping, speed optimizations, GBP authority, and intent-led blog content.",
        stack: ["On-page SEO", "Keyword research", "PageSpeed", "GBP", "Schema", "Blog content"],
        impact:
            "Reached #1 locally within ~6 months for queries like ‘bridal salon kandy’ and ‘bridal dressing kandy’; steady appointment calls from organic traffic.",
        link: "https://aleebridals.com",
    },
];

export function Projects() {
    return (
        <section className="glass-panel lazy-section rounded-3xl p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Project Builds</p>
                    <h2 className="text-2xl font-semibold">Recent work</h2>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-emerald-100">SEO · Local</span>
            </div>

            <div className="relative mt-6 space-y-4 pl-6">
                <div className="absolute left-3 top-0 bottom-0 w-px bg-white/10" aria-hidden />
                {projects.map((project) => (
                    <div
                        key={project.title}
                        className="group relative rounded-2xl border border-white/5 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-emerald-200/40 hover:bg-white/10"
                    >
                        <span className="absolute -left-4 top-6 h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_0_4px_rgba(124,243,198,0.15)]" />
                        <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1.5">
                                <p className="text-lg font-semibold text-white">{project.title}</p>
                                <p className="text-sm text-zinc-200/80">{project.blurb}</p>
                            </div>
                            <span className="rounded-full bg-emerald-300/20 px-3 py-1 text-xs font-semibold text-emerald-100">
                                Impact
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-emerald-100/90">{project.impact}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-100/80"
                                >
                                    {tech}
                                </span>
                            ))}
                            <a
                                href={project.link}
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-200/50 px-3 py-1 text-xs font-semibold text-emerald-100 transition hover:border-emerald-200 hover:text-white"
                            >
                                Visit site <span className="text-sm">↗</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
