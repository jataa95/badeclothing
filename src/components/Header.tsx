"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links, nav, site } from "@/content/site";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap header__in">
          <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
            <Image src="/images/logo.png" alt={site.name} width={444} height={326} preload />
          </Link>
          <nav className="nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(path, n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header__end">
            <a className="btn btn--solid header__order" href={links.whatsapp("Hi Bade Clothing, I'd like to place an order.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Order now
            </a>
            <button className="burger" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={isActive(path, n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--solid btn--block" href={links.whatsapp("Hi Bade Clothing, I'd like to place an order.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Order on WhatsApp
          </a>
          <a className="btn btn--block" href={links.call}>
            <PhoneIcon /> Call {site.phone}
          </a>
          <a className="btn btn--block" href={links.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> @{site.instagram}
          </a>
        </div>
      </div>
    </>
  );
}
