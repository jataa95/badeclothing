import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { focusOf, links, pillars, site } from "@/content/site";
import { OrderCta } from "@/components/OrderCta";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, InstagramIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description: "Bade Clothing is a Lagos menswear label making bespoke and ready-to-wear kaftans, two-piece sets and shirts.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">About Bade Clothing</p>
          <h1 className="h1" style={{ maxWidth: "14ch" }}>
            Menswear made to fit your style.
          </h1>
        </header>
        <div className="split">
          <Reveal className="split__media">
            <Image src="/images/products/cocoa-royale-1.webp" style={{ objectPosition: focusOf("cocoa-royale-1") }} alt="The Cocoa Royale kaftan in the Bade studio" fill sizes="(max-width: 900px) 100vw, 50vw" preload />
          </Reveal>
          <Reveal className="prose" delay={100}>
            <p>
              <strong>Bade Clothing</strong> is a fashion label from Lagos Island, built on one idea: a man should feel like himself, only sharper,
              in what he wears.
            </p>
            <p>
              We design kaftans, two-piece sets and shirts with clean lines, considered details and colour that holds its own. You&apos;ll find
              our metal brand plate, embroidered pockets and careful finishing on every piece.
            </p>
            <p>
              Choose from our ready-to-wear range in sizes S to 4XL, or have an outfit made to your exact measurements. Either way, we deliver
              anywhere in Nigeria.
            </p>
            <p className="gold" style={{ fontSize: 20, fontStyle: "italic" }}>
              {site.tagline}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
              <Link href="/shop" className="btn btn--solid">
                Shop the collection <ArrowIcon />
              </Link>
              <a href={links.instagram} className="btn" target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> @{site.instagram}
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <section className="rule" style={{ marginTop: "clamp(64px, 9vw, 128px)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap pillars">
          {pillars.map((p, i) => (
            <Reveal key={p.title} className="pillar" delay={i * 80}>
              <span className="pillar__n">0{i + 1}</span>
              <h2 className="h3">{p.title}</h2>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="mosaic">
            {["midnight-royale-1", "verdant-stripe-3", "dusk-stripe-1"].map((n, i) => (
              <Reveal key={n} delay={i * 80}>
                <Image src={`/images/products/${n}.webp`} alt="" style={{ objectPosition: focusOf(n) }} fill sizes="(max-width: 560px) 50vw, 33vw" />
              </Reveal>
            ))}
          </div>
          <p className="lead" style={{ marginTop: 20 }}>
            Visit or send for us: {site.address}.
          </p>
        </div>
      </section>

      <OrderCta />
    </>
  );
}
