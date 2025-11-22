export type Post = {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  href: string;
};

export const posts: Post[] = [
  {
    title: "How I ship measurable UX improvements with React Compiler",
    date: "Jan 2025",
    summary:
      "A quick rundown on enabling the React Compiler, finding unstable code paths, and landing low-risk perf gains in production UIs.",
    tags: ["React 19", "Performance", "DX"],
    href: "https://hashnode.com",
  },
  {
    title: "Local SEO playbook I used for Alee Bridals",
    date: "Dec 2024",
    summary:
      "Keyword mapping, GBP tuning, and fast templates that took a bridal salon to the #1 slot for high-intent location queries.",
    tags: ["SEO", "Local SEO", "Content"],
    href: "https://medium.com",
  },
  {
    title: "Measuring Core Web Vitals like an engineer, not a marketer",
    date: "Sep 2024",
    summary:
      "How I wire up RUM, synthetic checks, and alerting so Core Web Vitals stay green after launch—plus dashboards I share with clients.",
    tags: ["Web Vitals", "Observability", "Next.js"],
    href: "https://dev.to",
  },
];
