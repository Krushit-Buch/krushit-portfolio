// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS DATA
// `linkLabel: "View on GitHub"` → public personal repos (replace link with actual URL)
// `linkLabel: "Professional Project"` → proprietary client/employer work (links to profile)
// `badge: "Side Project"` → personal work, not employer history
// ─────────────────────────────────────────────────────────────────────────────

const projects = [
  {
    id: 1,
    title: "VaultVibe",
    description:
      "Smart personal expense tracker with offline-first data handling, automated recurring entries, and clean architecture patterns.",
    tags: ["Flutter", "Dart", "Clean Architecture", "Offline-First"],
    link: "https://github.com/Krushit-Buch", // TODO: Replace with actual repo link
    linkLabel: "View on GitHub",
    badge: null,
  },
  {
    id: 2,
    title: "Custom ERP — Insurance Sector",
    description:
      "Flutter ERP built for an insurance client covering Finance, Policies, Claims, Motor Policy, and DMS modules. Streamlined cross-departmental workflows and improved data management across the organisation.",
    tags: ["Flutter", "ERP", "BLoC", "REST API", "DMS"],
    link: "https://github.com/Krushit-Buch",
    linkLabel: "Professional Project",
    badge: null,
  },
  {
    id: 3,
    title: "OptoLinQ — POS & Clinic Management",
    description:
      "Flutter POS and clinic management platform for optometrist clinics and retail stores. Ships 9+ modules: HRM, Sales, Finance, Inventory, Diagnosis, Scheduling, Prescriptions, and Notifications.",
    tags: ["Flutter", "POS", "Provider", "REST API", "Multi-module"],
    link: "https://github.com/Krushit-Buch",
    linkLabel: "Professional Project",
    badge: null,
  },
  {
    id: 4,
    title: "Comprehensive ERP — SMEs",
    description:
      "Full-featured Flutter ERP serving as a unified operational hub for SME clients. Covers Sales, Finance, HRM, Inventory, Leads, and Scheduling in a single cross-platform application.",
    tags: ["Flutter", "ERP", "Clean Architecture", "REST API"],
    link: "https://github.com/Krushit-Buch",
    linkLabel: "Professional Project",
    badge: null,
  },
  {
    id: 5,
    title: "E-Commerce Mobile App",
    description:
      "Product discovery with pagination, offline cart persistence, REST API integration, and clean architecture. Fully cross-platform on Android and iOS.",
    tags: ["Flutter", "REST API", "Clean Architecture", "Offline Cart"],
    link: "https://github.com/Krushit-Buch", // TODO: Replace with actual repo link
    linkLabel: "View on GitHub",
    badge: null,
  },
  {
    id: 6,
    title: "ODI Over Rate Manager",
    description:
      "Cricket over-rate tracking app built with clean architecture. Demonstrates Riverpod state management, GoRouter navigation, and Supabase as backend.",
    tags: ["Flutter", "Riverpod", "GoRouter", "Supabase"],
    link: "https://github.com/Krushit-Buch", // TODO: Replace with actual repo link
    linkLabel: "View on GitHub",
    badge: "Side Project",
  },
];

export default projects;
