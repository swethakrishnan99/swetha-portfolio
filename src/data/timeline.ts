export type Step = {
  when: string;
  title: string;
  text: string;
  status?: "now" | "next";
};

export const timeline: Step[] = [
  { when: "Nov 2026", title: "Scoped the product", text: "An inventory app for any small or home business, on web and phone, rather than one niche." },
  { when: "Nov 2026", title: "Built and chose the back end", text: "Built the React and TypeScript front end, then chose Supabase for accounts, two-step login and cloud sync." },
  { when: "Nov 2026", title: "Fixed the name", text: "Renamed StockNest to Stakko to Stavoz after name clashes and domain costs, and bought stavoz.app." },
  { when: "Nov 2026", title: "Shipped it properly", text: "Moved hosting from GitHub Pages to Cloudflare Pages with clean addresses, and gave the demo its own address." },
  { when: "Dec 2026", title: "Free beta launch", text: "Open to everyone with no payments, so real users shape it. Paid plans are planned for around April 2027.", status: "now" },
  { when: "Next", title: "Roadmap", text: "Square sales sync, QuickBooks or Xero, one-click Shopify import and reorder forecasting.", status: "next" },
];