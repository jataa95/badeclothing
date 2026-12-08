import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop",
  description: "Kaftans, two-piece sets and shirts from Bade Clothing. Order on WhatsApp, in standard sizes or made to measure.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1 className="h1">Explore Our Shop</h1>
        <p className="lead">Every piece is available in sizes S to 4XL or made to your measurements. Pick a look and order it on WhatsApp.</p>
      </header>
      <ShopGrid />
    </div>
  );
}
