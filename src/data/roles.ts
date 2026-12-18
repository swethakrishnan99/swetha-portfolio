export type Role = {
  name: string;
  title: string;
  points: string[];
  proof: { href: string; label: string };
};

export const roles: Role[] = [
  {
    name: "Front-end developer",
    title: "Clear, responsive interfaces",
    points: [
      "50+ React 19 components for PulseFX's client and partner portals",
      "2.5+ years of React, TypeScript and Redux at Growth Cx",
    ],
    proof: { href: "/stavoz#archive", label: "See the screens" },
  },
  {
    name: "Full-stack / junior developer",
    title: "From database to deployed app",
    points: [
      "Stavoz: Supabase Auth, row-level security and offline sync",
      "Automated tests and CI on every pull request",
    ],
    proof: { href: "/stavoz#build", label: "See how it's built" },
  },
  {
    name: "Project coordinator",
    title: "Plans that turn into launches",
    points: [
      "Took Stavoz from idea to a live free beta",
      "Supervise a team of 5 at FreshCo",
    ],
    proof: { href: "/stavoz#launch", label: "See the project timeline" },
  },
  {
    name: "Forward deployed engineer",
    title: "Close to the customer, hands on the code",
    points: [
      "Turned PulseFX stakeholder needs into working screens",
      "Built Stavoz from inventory problems I handled at Best Buy",
    ],
    proof: { href: "#work", label: "See Stavoz" },
  },
];