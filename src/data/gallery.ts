import type { StaticImageData } from "next/image";
import product from "@/assets/stavoz/stavoz-product-reorder-forecast.jpg";
import phone from "@/assets/stavoz/stavoz-inventory-app-phone.jpg";
import reports from "@/assets/stavoz/stavoz-inventory-reports.jpg";
import orders from "@/assets/stavoz/stavoz-purchase-orders-by-supplier.jpg";
import products from "@/assets/stavoz/stavoz-products-list.jpg";

export type Shot = {
  label: string;
  title: string;
  text?: string;
  image: StaticImageData;
  alt: string;
  size: "wide" | "phone" | "small";
};

export const gallery: Shot[] = [
  {
    label: "Product page",
    title: "Every product knows when to reorder",
    text: "Days of stock left, reorder point, best-before batches and full stock history.",
    image: product,
    alt: "Stavoz product page for flour showing stock on hand and days left",
    size: "wide",
  },
  {
    label: "Phone",
    title: "Built for the shop floor",
    text: "Scan to count, stock in or out, from a phone.",
    image: phone,
    alt: "Stavoz phone home screen with a Scan to count button",
    size: "phone",
  },
  { label: "Reports", title: "Usage and waste", image: reports, alt: "Stavoz reports screen", size: "small" },
  { label: "Ordering", title: "One PO per supplier", image: orders, alt: "Stavoz purchase orders grouped by supplier", size: "small" },
  { label: "Products", title: "Import and export", image: products, alt: "Stavoz products list", size: "small" },
];