import Image from "next/image";
import Link from "next/link";
import { Icon } from "../components/icons";
import { BoxSection, MenuSection, OrderInvite, StorySection, VisitSection } from "../components/storefront";
import { shop } from "../lib/shop";
import { assetPath } from "../lib/assets";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Image className="hero-image" src={assetPath("/images/hero.jpg")} alt="" fill preload sizes="100vw" />
        <div className="hero-overlay" />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> Bienvenue chez nous</p>
            <h1 id="hero-title">Pâtisserie <em>Yassmine</em></h1>
            <p className="hero-description">Des croissants dorés, des cœurs généreux et le plaisir d’une pause gourmande, au cœur de Casablanca.</p>
            <Link className="button button-gold" href="/carte"><Icon name="pastry" size={22} /> Découvrir la carte</Link>
          </div>
          <div className="hero-caption"><Icon name="pin" size={16} /> {shop.city}</div>
        </div>
      </section>
      <MenuSection />
      <StorySection />
      <BoxSection />
      <OrderInvite />
      <VisitSection />
    </>
  );
}
