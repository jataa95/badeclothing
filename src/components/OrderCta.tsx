import Image from "next/image";
import { focusOf, links, site } from "@/content/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function OrderCta() {
  return (
    <section className="cta-band">
      <div className="wrap">
        <Reveal className="cta">
          <div className="cta__copy">
            <p className="eyebrow">Ready when you are</p>
            <h2 className="h2">Ready to place your order?</h2>
            <p className="lead">
              Send us your preferred outfit, size, colour and quantity on WhatsApp or by DM. For bespoke pieces, we&apos;ll take your
              measurements and share a completion date.
            </p>
            <div className="cta__actions">
              <a className="btn btn--solid" href={links.whatsapp("Hi Bade Clothing, I'd like to place an order.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp {site.whatsapp}
              </a>
              <a className="btn" href={links.call}>
                <PhoneIcon /> Call {site.phone}
              </a>
            </div>
            <small>By placing an order with us, you agree to our ordering policies.</small>
          </div>
          <div className="cta__media">
            <Image src="/images/products/verdant-stripe-1.webp" style={{ objectPosition: focusOf("verdant-stripe-1") }} alt="A couple in matching Bade Clothing striped shirts" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
