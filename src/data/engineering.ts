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
    code: "worker/assistant.ts",
    title: "An AI agent that stays private",
    text: "Ask Stavoz answers questions like \"what should I reorder this week?\" with Cloudflare Workers AI. When a question needs it, the model calls a tool: it forecasts the weeks ahead or drafts purchase orders, then explains what it found. It sees a summary of the stock, never customer names, and the database enforces a daily question limit per plan.",
  },
  {
    code: "Durable Objects + WebSockets",
    title: "Live support chat",
    text: "Shops chat with support in real time over WebSockets, with read ticks, typing and an unread count. One Cloudflare Durable Object holds the conversations, Web Push and email follow up on unread messages, and support works from its own app with its own login.",
  },
  {
    code: "inventorySetQuantities",
    title: "Shopify, Square and QuickBooks in sync",
    text: "Web orders and till sales take stock out by themselves, and finished orders and deliveries become QuickBooks sales and bills. Stock updates to Shopify only go through if Shopify's number hasn't changed, so a sale at the same moment is never overwritten.",
  },
  {
    code: "npm run check",
    title: "Tested on every change",
    text: "Vitest and Testing Library for screens, SQL tests for the security rules, Playwright end-to-end, and GitHub Actions on every pull request.",
  },
];