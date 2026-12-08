"use client";

import { useMemo, useState } from "react";
import { collections, links, products, type CollectionSlug } from "@/content/site";
import { ProductCard } from "./ProductCard";
import { SearchIcon, WhatsAppIcon } from "./Icons";

const shopCollections = collections.filter((c) => !c.href);

export function ShopGrid({ initial = [] }: { initial?: CollectionSlug[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<CollectionSlug[]>(initial);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (active.length === 0 || active.includes(p.collection)) &&
        (!q || `${p.name} ${p.summary}`.toLowerCase().includes(q)),
    );
  }, [query, active]);

  const toggle = (slug: CollectionSlug) =>
    setActive((a) => (a.includes(slug) ? a.filter((s) => s !== slug) : [...a, slug]));

  return (
    <div className="shop">
      <aside className="shop__side">
        <label className="search">
          <span className="sr-only">Search products</span>
          <SearchIcon />
          <input type="search" placeholder="Search…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <fieldset className="filters" style={{ margin: 0 }}>
          <legend className="eyebrow" style={{ padding: 0, marginBottom: 4 }}>
            Collections
          </legend>
          {shopCollections.map((c) => (
            <label key={c.slug} className="check">
              <input type="checkbox" checked={active.includes(c.slug)} onChange={() => toggle(c.slug)} />
              {c.name}
              <em>{products.filter((p) => p.collection === c.slug).length}</em>
            </label>
          ))}
        </fieldset>
        <div className="side-note">
          <strong style={{ fontWeight: 500 }}>Want it made to measure?</strong>
          Every piece can be made bespoke. Send us your measurements on WhatsApp.
          <a className="btn btn--solid" href={links.whatsapp("Hi Bade Clothing, I'd like a bespoke outfit.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Start bespoke
          </a>
        </div>
      </aside>
      <div>
        <p className="shop__count" aria-live="polite">
          {list.length} {list.length === 1 ? "piece" : "pieces"}
        </p>
        {list.length ? (
          <div className="grid">
            {list.map((p, i) => (
              <ProductCard key={p.slug} product={p} preload={i < 3} />
            ))}
          </div>
        ) : (
          <p className="empty">Nothing matches that yet. Try another search, or ask us to make it for you.</p>
        )}
      </div>
    </div>
  );
}
