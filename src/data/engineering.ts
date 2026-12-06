export type Decision = {
  code: string;
  title: string;
  text: string;
};

export const engineering: Decision[] = [
  {
    code: "src/lib/cloud/",
    title: "Works offline, syncs in seconds",
    text: "Every change saves on the device first and is sent within a couple of seconds. Offline work goes up when the connection comes back.",
  },
  {
    code: "apply_movement()",
    title: "Stock counts can't be lost",
    text: "The database applies each stock movement to the product's quantity. Two people counting offline both count, and no device can overwrite a quantity.",
  },
  {
    code: "Postgres RLS + TOTP",
    title: "Each business is private",
    text: "Row-level security lets people see only the businesses they belong to. Two-step login is enforced by the database, not just the app.",
  },
  {
    code: "npm run check",
    title: "Tested on every change",
    text: "Vitest and Testing Library for screens, SQL tests for the security rules, Playwright end-to-end, and GitHub Actions on every pull request.",
  },
];