import type { Metadata } from "next";
import { custom, links, orderSteps, policies, site } from "@/content/site";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SizeTable } from "@/components/SizeTable";

export const metadata: Metadata = {
  title: "How to Order",
  description: "Everything you need to know before placing your Bade Clothing order: steps, bespoke production, delivery, policies and size guide.",
  alternates: { canonical: "/how-to-order" },
};

export default function HowToOrderPage() {
  return (
    <>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">Support</p>
          <h1 className="h1">How to Order</h1>
          <p className="lead">Everything you need to know before placing your order.</p>
        </header>
      </div>

      <section className="cta-band" style={{ paddingTop: "clamp(40px, 5vw, 64px)" }}>
        <div className="wrap">
          <div className="steps">
            {orderSteps.map((s, i) => (
              <Reveal key={s.title} className="step" delay={i * 80}>
                <span className="step__n">0{i + 1}</span>
                <h2 className="h3">{s.title}</h2>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap info-grid">
          <Reveal className="info-block" as="div">
            <h2 className="h2" id="custom">
              Custom orders &amp; production
            </h2>
            <ul className="info-list">
              {custom.map((c) => (
                <li key={c.title}>
                  <b>{c.title}</b>
                  {c.body}
                </li>
              ))}
            </ul>
            <h2 className="h2" id="delivery" style={{ marginTop: 32 }}>
              Delivery
            </h2>
            <ul className="info-list">
              <li>Delivery is available within Lagos and across Nigeria.</li>
              <li>Please note that delivery fees are paid by the customer.</li>
            </ul>
          </Reveal>
          <Reveal className="info-block" delay={100}>
            <h2 className="h2" id="policies">
              Important policies
            </h2>
            <p className="eyebrow">Please read before ordering</p>
            <ul className="info-list">
              {policies.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap info-grid">
          <Reveal className="info-block">
            <h2 className="h2" id="size-guide">
              Size guide
            </h2>
            <SizeTable />
            <p className="lead">Sizes in inches. Not sure? Choose bespoke and we&apos;ll work from your measurements.</p>
          </Reveal>
          <Reveal className="contact-card" delay={100}>
            <p className="eyebrow" style={{ color: "var(--gold-soft)" }}>
              Contact
            </p>
            <h2 className="h2">Ready to place your order?</h2>
            <div className="contact-lines">
              <a href={links.call}>
                <span>Call:</span> {site.phone}
              </a>
              <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer">
                <span>WhatsApp:</span> {site.whatsapp}
              </a>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer">
                <span>Instagram:</span> @{site.instagram}
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a className="btn btn--gold" href={links.whatsapp("Hi Bade Clothing, I'd like to place an order.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp us
              </a>
              <a className="btn" href={links.call}>
                <PhoneIcon /> Call
              </a>
              <a className="btn" href={links.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> DM
              </a>
            </div>
            <small>Note: by placing an order with us, you agree to our ordering policies. Thank you for choosing Bade Clothing.</small>
          </Reveal>
        </div>
      </section>
    </>
  );
}
