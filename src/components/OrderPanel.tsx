"use client";

import { useState } from "react";
import { links, sizes, type Product } from "@/content/site";
import { ArrowIcon, WhatsAppIcon } from "./Icons";

const options = [...sizes, "Bespoke"] as const;

/** Size + quantity picker that writes a ready-to-send WhatsApp order message. */
export function OrderPanel({ product }: { product: Product }) {
  const [size, setSize] = useState<(typeof options)[number] | null>(null);
  const [qty, setQty] = useState(1);

  const message = [
    `Hi Bade Clothing, I'd like to order ${product.name}.`,
    `Size: ${size === "Bespoke" ? "Bespoke (I'll send my measurements)" : (size ?? "Please advise")}`,
    `Colour: As seen`,
    `Quantity: ${qty}`,
  ].join("\n");

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="sizes">
        <div className="sizes__top">
          <span>Size{size ? `: ${size}` : ""}</span>
          <a href="#size-guide-panel">Size guide</a>
        </div>
        <div className="sizes__list" role="group" aria-label="Choose a size">
          {options.map((s) => (
            <button key={s} type="button" className="size" aria-pressed={size === s} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="order-row">
        <span>Quantity</span>
        <div className="qty">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <output aria-live="polite">{qty}</output>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(20, q + 1))}>
            +
          </button>
        </div>
      </div>
      <a className="btn btn--solid btn--block" href={links.whatsapp(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon /> Order on WhatsApp <ArrowIcon />
      </a>
      <p className="pdp__note">Orders are confirmed once payment is received. Production takes at least 3 working days.</p>
    </div>
  );
}
