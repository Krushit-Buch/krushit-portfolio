// ─────────────────────────────────────────────────────────────────────────────
// EXPERIENCE DATA
// Ordered most-recent first.
// `expanded: true` → full bullet list shown by default.
// `expanded: false` → compact single-line display (internships).
// ─────────────────────────────────────────────────────────────────────────────

const experience = [
  {
    id: 1,
    title: "Team Lead",
    company: "Parthvitech Innovatives LLP",
    period: "May 2025 – Dec 2025",
    expanded: true,
    bullets: [
      "Led end-to-end delivery of multiple concurrent Flutter projects across mobile and ERP domains.",
      "Ran sprint planning, task allocation, and milestone tracking for a cross-functional engineering team.",
      "Mentored interns and junior developers; conducted performance reviews and growth planning sessions.",
      "Served as primary client-facing liaison — requirements gathering, demos, and post-launch support.",
      "Enforced code review standards and architectural guidelines, reducing post-release defect rates.",
      "Role concluded following a company-wide restructuring that closed the mobile development department.",
    ],
  },
  {
    id: 2,
    title: "Software Developer – Flutter",
    company: "Parthvitech Innovatives LLP",
    period: "Nov 2023 – May 2025",
    expanded: true,
    bullets: [
      "Led high-complexity Flutter projects, delivering consistently against client timelines.",
      "Built cross-platform solutions targeting Android and iOS from a single codebase.",
      "Implemented zero-downtime live update strategies for production apps.",
      "Mentored junior developers on clean architecture patterns and Flutter best practices.",
      "Integrated REST APIs, Firebase, and Supabase backends across multiple domain applications.",
    ],
  },
  {
    id: 3,
    title: "Flutter Developer Intern",
    company: "Parthvitech Innovatives LLP",
    period: "Aug 2023 – Nov 2023",
    expanded: false,
    bullets: [
      "Built core modules for an insurance ERP application from domain requirements through to delivery.",
    ],
  },
  {
    id: 4,
    title: "Android Developer Intern (Java)",
    company: "Parthvitech Innovatives LLP",
    period: "Jan 2023 – Aug 2023",
    expanded: false,
    bullets: [
      "Optimised Android applications and resolved cross-device and OS-version defects.",
    ],
  },
];

export default experience;
