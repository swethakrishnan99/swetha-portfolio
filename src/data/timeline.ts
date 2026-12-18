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
  { when: "Nov 2026", title: "Connected the tools shops use", text: "Two-way Shopify sync, Square till sales, QuickBooks Online sales and bills, one-click Shopify import and reorder forecasting." },
  { when: "Nov 2026", title: "Added Ask Stavoz", text: "A free AI assistant that answers questions about your own stock, with daily limits per plan." },
  { when: "Dec 2026", title: "Fixed what testers found", text: "Safer Shopify stock updates, spreadsheet updates with only some columns, and receiving cases as single units, all from Reddit feedback." },
  { when: "Dec 2026", title: "Shipping and Shopify orders", text: "Shipping labels through EasyPost, packing slips, Shopify returns, refunds and pickups, and emailing purchase orders to suppliers." },
  { when: "Dec 2026", title: "Live support chat", text: "Real-time \"Chat with us\" over WebSockets, plus Team Messages for shops with staff. Support has its own app and login." },
  { when: "Dec 2026", title: "Ask Stavoz became an agent", text: "It can now forecast the weeks ahead and draft purchase orders by itself, not just answer questions." },
  { when: "Dec 2026", title: "Free beta launch", text: "Open to everyone with no payments, so real users shape it. Paid plans are planned for around April 2027.", status: "now" },
  { when: "Next", title: "Roadmap", text: "Import straight from a QuickBooks export, the Shopify App Store listing, Xero, and paid plans from April 2027.", status: "next" },
];