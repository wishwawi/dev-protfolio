import React from "react";

const headlineLinks = [
    {
        label: "Resume",
        href: "https://example.com/resume.pdf",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com", // replace with actual profile URL
    },
    {
        label: "GitHub",
        href: "https://github.com/",
    },
];

export function Hero() {
    return (
        <header className="glass-panel grid gap-8 rounded-3xl px-7 py-8 shadow-lg sm:grid-cols-[1.4fr_1fr] sm:items-center">
            <div className="space-y-4">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-emerald-200/90">
                    Available for select projects • 2025
                </p>
                <div className="space-y-3">
                    <h1 className="text-4xl leading-tight sm:text-5xl">
                        Wishwa Gayan
                        <span className="block text-lg font-semibold text-emerald-200/90 sm:text-xl">
                            Full-stack engineer at Autoleague X • React, Next.js, Node.js
                        </span>
                    </h1>
                    <p className="max-w-2xl text-pretty text-sm text-zinc-200/80 sm:text-base">
                        Colombo-based developer with a CS degree from University of Peradeniya. I build web & mobile experiences
                        with React/Next, Node, and modern tooling—focusing on performance, accessibility, and measurable outcomes.
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <a
                        href="mailto:vishwa.builds@gmail.com"
                        className="group inline-flex items-center gap-2 rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-emerald-200"
                    >
                        Book a call
                        <span className="text-base transition group-hover:translate-x-0.5">↗</span>
                    </a>
                    <a
                        href="https://cal.com"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:-translate-y-0.5 hover:border-emerald-200/60"
                    >
                        Download CV
                    </a>
                </div>
            </div>

            <div className="grid gap-4 sm:justify-end">
                <div className="glass-panel rounded-2xl px-5 py-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-300/70">Channels</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {headlineLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-sm text-emerald-100 transition hover:border-emerald-200/80 hover:text-white"
                            >
                                {link.label}
                                <span className="text-xs text-emerald-200">↗</span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="glass-panel rounded-2xl px-5 py-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-zinc-300/70">Snapshot</p>
                    <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-zinc-200/80">
                        <div>
                            <p className="text-2xl font-semibold text-white">4</p>
                            <p>years building products</p>
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-white">500+</p>
                            <p>LinkedIn connections</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
