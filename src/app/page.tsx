import Image from "next/image";
import Link from "next/link";
import { collections, featuredSets, newArrivals, pillars, reels, site } from "@/content/site";
import { AutoVideo } from "@/components/AutoVideo";
import { ProductCard } from "@/components/ProductCard";
import { OrderCta } from "@/components/OrderCta";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/Icons";

const heroClips = [
  { name: "hero-citrine-royale", label: "The Citrine Royale on the move" },
  { name: "hero-mocha-royale", label: "The Mocha Royale on the move" },
  { name: "hero-bordeaux-luxe", label: "The Bordeaux Luxe on the move" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="wrap">
          <div className="hero__frame">
            {heroClips.map((c) => (
              <div className="media" key={c.name}>
                <AutoVideo name={c.name} label={c.label} />
              </div>
            ))}
            <div className="hero__shade" />
            <div className="hero__copy">
              <p className="eyebrow">Bespoke &amp; ready-to-wear menswear · Lagos</p>
              <h1 className="h1">{site.signoff}</h1>
              <Link href="/shop" className="btn btn--light">
                Shop now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="section">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <p className="eyebrow">Available as seen</p>
              <h2 className="h2">New Arrivals</h2>
            </div>
            <Link href="/shop" className="btn">
              View more
            </Link>
          </Reveal>
          <div className="grid grid--scroll">
            {newArrivals.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="rule" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="wrap pillars">
          {pillars.map((p, i) => (
            <Reveal key={p.title} className="pillar" delay={i * 80}>
              <span className="pillar__n">0{i + 1}</span>
              <h3 className="h3">{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="section">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <h2 className="h2">Collections</h2>
            </div>
          </Reveal>
          <div className="collections">
            {collections.map((c, i) => (
              <Reveal key={c.slug} delay={i * 70}>
                <Link href={c.href ?? `/shop/collections/${c.slug}`} className="coll" style={{ display: "block" }}>
                  <Image src={c.image} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" />
                  <span className="coll__copy">
                    <span className="coll__name">{c.name}</span>
                    <span className="coll__blurb">{c.blurb}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="section">
        <div className="wrap">
          <div className="statement">
            <Image src="/images/products/ebony-knot-1.webp" alt="" fill sizes="100vw" />
            <Reveal className="statement__copy">
              <p className="eyebrow">{site.tagline}</p>
              <p>Menswear made to fit your style, cut in Lagos and worn with confidence.</p>
              <Link href="/about" className="btn btn--light">
                Our story
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reels */}
      <section className="section">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <p className="eyebrow">@{site.instagram}</p>
              <h2 className="h2">In Motion</h2>
            </div>
            <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className="btn">
              Follow
            </a>
          </Reveal>
          <div className="reels">
            {reels.map((r) => (
              <div key={r.src} className="reel">
                <AutoVideo name={r.src} label={r.label} sound />
                <Link href={r.href} className="reel__label">
                  {r.label}
                  <ArrowIcon width={16} height={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-piece sets */}
      <section className="section">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <p className="eyebrow">Ready to wear</p>
              <h2 className="h2">Two-Piece Sets</h2>
            </div>
            <Link href="/shop/collections/two-piece-sets" className="btn">
              View more
            </Link>
          </Reveal>
          <div className="grid grid--scroll">
            {featuredSets.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OrderCta />
    </>
  );
}
