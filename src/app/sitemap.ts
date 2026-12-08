import type { MetadataRoute } from "next";
import { collections, products, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/shop",
    "/about",
    "/how-to-order",
    ...collections.filter((c) => !c.href).map((c) => `/shop/collections/${c.slug}`),
    ...products.map((p) => `/shop/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
