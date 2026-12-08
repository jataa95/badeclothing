import Image from "next/image";
import Link from "next/link";
import { collections, links, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Image src="/images/logo-light.png" alt={site.name} width={444} height={326} />
            <p>Menswear made to fit your style. Kaftans, two-piece sets and bespoke tailoring from Lagos Island, delivered nationwide.</p>
            <div className="footer__contact">
              <a href={links.call}>Call: {site.phone}</a>
              <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer">
                WhatsApp: {site.whatsapp}
              </a>
              <span>{site.address}</span>
            </div>
          </div>
          <div className="footer__col">
            <h4>Main</h4>
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/about">About us</Link>
            <Link href="/how-to-order">How to order</Link>
          </div>
          <div className="footer__col">
            <h4>Collections</h4>
            {collections.map((c) => (
              <Link key={c.slug} href={c.href ?? `/shop/collections/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div className="footer__col">
            <h4>Help</h4>
            <Link href="/how-to-order#size-guide">Size guide</Link>
            <Link href="/how-to-order#delivery">Delivery</Link>
            <Link href="/how-to-order#policies">Policies</Link>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>
        <p className="footer__sign" aria-hidden>
          Let&rsquo;s make your <em>next fit.</em>
        </p>
        <div className="footer__bottom">
          <span>
            © 2026 {site.name}. All rights reserved.
          </span>
          <span>{site.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
