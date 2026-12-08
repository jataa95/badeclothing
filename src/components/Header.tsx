"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { announcements, links, site } from "@/content/site";
import { ArrowIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

const left = [
  { label: "Shop", href: "/shop" },
  { label: "Kaftans", href: "/shop/collections/kaftans" },
  { label: "Two-Piece Sets", href: "/shop/collections/two-piece-sets" },
];
const right = [
  { label: "About", href: "/about" },
  { label: "How to Order", href: "/how-to-order" },
];
const menu = [{ label: "Home", href: "/" }, ...left, { label: "Shirts", href: "/shop/collections/shirts" }, ...right];

const isActive = (path: string, href: string) =>
  href === "/" ? path === "/" : path === href || (href !== "/shop" && path.startsWith(href));

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const overlay = path === "/" && !scrolled;
  const order = links.whatsapp("Hi Bade Clothing, I'd like to place an order.");

  return (
    <>
      <header className={`header${overlay ? " header--overlay" : ""}${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="topbar">
          <a className="topbar__track" href={order} target="_blank" rel="noopener noreferrer" aria-label={announcements.join(". ")}>
            {[0, 1].map((copy) => (
              <span key={copy} className="topbar__group" aria-hidden>
                {announcements.map((a, i) => (
                  <span key={a} className={i === 0 ? "topbar__item topbar__item--sale" : "topbar__item"}>
                    {a}
                  </span>
                ))}
              </span>
            ))}
          </a>
        </div>
        <div className="navbar">
          <div className="wrap navbar__in">
            <nav className="navbar__links" aria-label="Shop">
              {left.map((n) => (
                <Link key={n.href} href={n.href} aria-current={isActive(path, n.href) ? "page" : undefined}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <Link href="/" className="brand" aria-label={`${site.name}, home`}>
              <Image className="brand__dark" src="/images/logo.png" alt="" width={444} height={326} preload />
              <Image className="brand__light" src="/images/logo-light.png" alt="" width={444} height={326} preload />
            </Link>
            <div className="navbar__end">
              <nav className="navbar__links" aria-label="Information">
                {right.map((n) => (
                  <Link key={n.href} href={n.href} aria-current={isActive(path, n.href) ? "page" : undefined}>
                    {n.label}
                  </Link>
                ))}
              </nav>
              <a className="navbar__icon" href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Bade Clothing on Instagram">
                <InstagramIcon />
              </a>
              <a className="navbar__order" href={order} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>Order</span>
              </a>
              <button className="burger" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
                <span className="burger__label">{open ? "Close" : "Menu"}</span>
                <span className="burger__icon" aria-hidden>
                  <i />
                  <i />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          {menu.map((n, i) => (
            <Link key={n.href} href={n.href} style={{ "--i": i } as CSSProperties} aria-current={isActive(path, n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--gold btn--block" href={order} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Order on WhatsApp <ArrowIcon />
          </a>
          <div className="mobile-menu__row">
            <a href={links.call}>
              <PhoneIcon /> {site.phone}
            </a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> @{site.instagram}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
