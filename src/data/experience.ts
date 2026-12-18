export type Job = {
  kind: "work" | "education";
  when: string;
  role: string;
  org: string;
  where: string;
  text: string;
};
export const experience: Job[] = [
  {
    kind: "work",
    when: "2026 — now",
    role: "Founder & developer",
    org: "Stavoz",
    where: "stavoz.app",
    text: "Built and launched an inventory app for small businesses, from roadmap to live beta.", },
  {
    kind: "work",
    when: "Sep — Dec 2026",
    role: "Front-End Developer Intern (MBA Capstone)",
    org: "PulseFX",
    where: "Toronto",
    text: "Built the front end of the client and partner portals in React 19, working with the consulting team." ,},
  {
    kind: "work",
    when: "May 2025 — now",
    role: "Supervisor (from Jul 2026) & Sales Associate",
    org: "FreshCo (Sobeys)",
    where: "Toronto",
    text: "Lead a team of 5 on shift: scheduling, training and customer escalations. Promoted after 14 months.",},
  {
    kind: "work",
    when: "Oct 2023 — Apr 2025",
    role: "Parts Processor",
    org: "Best Buy",
    where: "Brampton",
    text: "Kept parts inventory accurate in Oracle and Clarify SMART and filled requests across teams.",},
  {
    kind: "work",
    when: "Jan 2021 — Aug 2023",
    role: "Front-End Developer",
    org: "Growth Cx",
    where: "Kochi, India",
    text: "Built React and TypeScript web apps with Firebase, Stripe and ApexCharts, plus client WordPress sites." ,},
  {
    kind: "education",
    when: "Dec 2026",
    role: "MBA, Information Systems Management",
    org: "International Business University",
    where: "Toronto",
    text: "Applied consulting in business technology, with a capstone at PulseFX.",
  },
  {
    kind: "education",
    when: "2016 — 2020",
    role: "BTech, Electrical & Electronics Engineering",
    org: "Federal Institute of Science and Technology (FISAT)",
    where: "Kerala, India",
    text: "Four-year engineering degree: the analytical, problem-solving foundation behind my software work.",
  },
];