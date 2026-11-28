"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "./icons";

export const links = [
  { href: "/", label: "Accueil" },
  { href: "/carte", label: "La carte" },
  { href: "/notre-maison", label: "Notre maison" },
  { href: "/contact", label: "Contact" },
];

export function Header({ name }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label={name} onClick={() => setIsOpen(false)}>
          <span className="brand-icon"><Icon name="pastry" size={27} /></span>
          <span className="brand-type"><small>PÂTISSERIE</small><strong>Yassmine</strong></span>
        </Link>
        <button type="button" className="mobile-toggle" aria-controls="site-navigation" aria-expanded={isOpen} aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setIsOpen(!isOpen)}>
          <Icon name={isOpen ? "close" : "menu"} size={26} />
        </button>
        <nav id="site-navigation" className={isOpen ? "top-nav is-open" : "top-nav"} aria-label="Navigation principale">
          {links.map(({ href, label }) => (
            <Link key={href} className={pathname === href ? "active" : undefined} aria-current={pathname === href ? "page" : undefined} href={href} onClick={() => setIsOpen(false)}>{label}</Link>
          ))}
        </nav>
        <Link className="button button-primary header-order" href="/contact#commande" onClick={() => setIsOpen(false)}>
          <Icon name="bag" size={17} /> Commander
        </Link>
      </div>
    </header>
  );
}
