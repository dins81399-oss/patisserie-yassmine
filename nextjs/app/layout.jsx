import Link from "next/link";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { WhatsAppLink } from "../components/storefront";
import { shop } from "../lib/shop";
import "./globals.css";

export const metadata = {
  title: { default: "Pâtisserie Yassmine · Croissants à Casablanca", template: "%s | Pâtisserie Yassmine" },
  description: "Six croissants sucrés et salés chez Pâtisserie Yassmine à Casablanca. Découvrez la carte et préparez votre commande.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <Header name={shop.name} />
        <main id="contenu">{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <Link className="footer-brand" href="/"><Icon name="pastry" size={24} />{shop.name}</Link>
            <nav aria-label="Navigation de pied de page">
              <Link href="/carte">La carte</Link><Link href="/notre-maison">Notre maison</Link><Link href="/contact">Contact</Link>
            </nav>
            <a href={"tel:" + shop.phoneHref}>{shop.phoneDisplay}</a>
          </div>
        </footer>
        <WhatsAppLink className="whatsapp-float"><span>WhatsApp</span></WhatsAppLink>
      </body>
    </html>
  );
}
