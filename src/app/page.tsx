import Image from "next/image";
import Link from "next/link";
import { collections, featuredSets, focusOf, newArrivals, pillars, reels, site } from "@/content/site";
import { AutoVideo } from "@/components/AutoVideo";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { OrderCta } from "@/components/OrderCta";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/Icons";

export default function Home() {
  return (
    <>
      <Hero />

      {/* New arrivals */}
      <section className="section">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <p className="eyebrow">Available as seen</p>
              <h2 className="h2">
                New <em>Arrivals</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid--scroll">
            {newArrivals.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="more">
            <Link href="/shop" className="btn">
              View more <ArrowIcon />
            </Link>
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
              <h2 className="h2">
                The <em>Collections</em>
              </h2>
            </div>
          </Reveal>
          <div className="collections">
            {collections.map((c, i) => (
              <Reveal key={c.slug} delay={i * 70}>
                <Link href={c.href ?? `/shop/collections/${c.slug}`} className="coll" style={{ display: "block" }}>
                  <Image src={c.image} alt="" style={{ objectPosition: focusOf(c.image) }} fill sizes="(max-width: 900px) 50vw, 25vw" />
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
            <div className="statement__media">
              <Image src="/images/products/ebony-knot-1.webp" alt="The Ebony Knot kaftan" style={{ objectPosition: focusOf("ebony-knot-1") }} fill sizes="(max-width: 860px) 100vw, 50vw" />
            </div>
            <Reveal className="statement__copy">
              <p className="eyebrow">{site.tagline}</p>
              <p>Menswear made to fit your style, cut in Lagos and worn with confidence.</p>
              <Link href="/about" className="btn btn--light">
                Our story <ArrowIcon />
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
              <h2 className="h2">
                In <em>Motion</em>
              </h2>
            </div>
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
          <div className="more">
            <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className="btn">
              Follow on Instagram <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* Two-piece sets */}
      <section className="section">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <p className="eyebrow">Ready to wear</p>
              <h2 className="h2">
                Two-Piece <em>Sets</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid--scroll">
            {featuredSets.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="more">
            <Link href="/shop/collections/two-piece-sets" className="btn">
              View more <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <OrderCta />
    </>
  );
}
