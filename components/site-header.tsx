"use client";

import { useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Find us", href: "#location" },
];

export function Wordmark() {
  return <a href="#top" className="wordmark"><span>Hotel</span>{" "}Benizia</a>;
}

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };

  return (
    <header className="site-header">
      <div className="shell header-row">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="button header-book" href="#enquire">Enquire <ArrowUpRight size={16} aria-hidden="true" /></a>
        <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
          if (event.key === "Escape") {
            close();
            menu.current?.querySelector("summary")?.focus();
          }
        }}>
          <summary><Menu className="menu-open" size={22} aria-hidden="true" /><X className="menu-close" size={22} aria-hidden="true" /><span className="sr-only">Menu</span></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}
            <a href="#enquire" onClick={close}>Enquire <ArrowUpRight size={16} aria-hidden="true" /></a>
          </nav>
        </details>
      </div>
    </header>
  );
}
