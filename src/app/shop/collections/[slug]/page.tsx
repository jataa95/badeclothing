import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections, type CollectionSlug } from "@/content/site";
import { ShopGrid } from "@/components/ShopGrid";

const shopCollections = collections.filter((c) => !c.href);

export function generateStaticParams() {
  return shopCollections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = shopCollections.find((x) => x.slug === slug);
  return c ? { title: c.name, description: c.blurb, alternates: { canonical: `/shop/collections/${c.slug}` } } : {};
}

export default async function CollectionPage({ params }: PageProps<"/shop/collections/[slug]">) {
  const { slug } = await params;
  const c = shopCollections.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link>
        <span aria-hidden>/</span>
        <span>{c.name}</span>
      </nav>
      <header className="page-head" style={{ paddingTop: 16 }}>
        <h1 className="h1">{c.name}</h1>
        <p className="lead">{c.blurb}</p>
      </header>
      <ShopGrid key={slug} initial={[slug as CollectionSlug]} />
    </div>
  );
}
