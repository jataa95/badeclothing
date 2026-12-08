import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collectionName, focusOf, getProduct, links, policies, products, site } from "@/content/site";
import { AutoVideo } from "@/components/AutoVideo";
import { ArrowIcon, ChevronIcon, InstagramIcon } from "@/components/Icons";
import { OrderPanel } from "@/components/OrderPanel";
import { ProductCard } from "@/components/ProductCard";
import { SizeTable } from "@/components/SizeTable";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { title: `${p.name} — ${site.name}`, description: p.summary, images: [p.images[0]] },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = [
    ...products.filter((p) => p.slug !== slug && p.collection === product.collection),
    ...products.filter((p) => p.slug !== slug && p.collection !== product.collection),
  ].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.details,
    image: product.images.map((i) => `${site.url}${i}`),
    brand: { "@type": "Brand", name: site.name },
    category: collectionName(product.collection),
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link>
        <span aria-hidden>/</span>
        <Link href={`/shop/collections/${product.collection}`}>{collectionName(product.collection)}</Link>
        <span aria-hidden>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="pdp">
        <div className="pdp__gallery">
          {product.images.map((src, i) => (
            <div className="pdp__shot" key={src}>
              <Image src={src} style={{ objectPosition: focusOf(src) }} alt={i === 0 ? product.name : `${product.name}, view ${i + 1}`} fill sizes="(max-width: 900px) 86vw, 60vw" preload={i === 0} />
            </div>
          ))}
          {product.video && (
            <div className="pdp__shot">
              <AutoVideo name={product.video} label={`${product.name} on the move`} sound />
            </div>
          )}
        </div>

        <aside className="pdp__info">
          <h1>{product.name}</h1>
          <p className="lead" style={{ fontSize: 16 }}>
            {product.summary}
          </p>
          <p className="pdp__price">
            {collectionName(product.collection)} <i /> Price on request
          </p>
          <OrderPanel product={product} />
          <div className="acc">
            <details open>
              <summary>
                Product details <ChevronIcon />
              </summary>
              <div className="acc__body">
                <p>{product.details}</p>
                <p>Available ready-to-wear in sizes S to 4XL, or made to your measurements.</p>
              </div>
            </details>
            <details id="size-guide-panel">
              <summary>
                Size guide <ChevronIcon />
              </summary>
              <div className="acc__body">
                <SizeTable />
                <p>Measurements in inches. Between sizes? Choose Bespoke and send us your measurements.</p>
              </div>
            </details>
            <details>
              <summary>
                Delivery &amp; policies <ChevronIcon />
              </summary>
              <div className="acc__body">
                <p>Delivery is available within Lagos and across Nigeria. Delivery fees are paid by the customer.</p>
                <ul>
                  {policies.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Link href="/how-to-order" style={{ color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                  Read how ordering works
                </Link>
              </div>
            </details>
          </div>
          <a className="btn" href={links.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> Or DM @{site.instagram}
          </a>
        </aside>
      </div>

      <section style={{ paddingBottom: "clamp(64px, 9vw, 128px)" }}>
        <div className="head">
          <div>
            <h2 className="h2">Browse more</h2>
          </div>
        </div>
        <div className="grid grid--scroll">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="more">
          <Link href="/shop" className="btn">
            View all <ArrowIcon />
          </Link>
        </div>
      </section>
    </div>
  );
}
