import Link from "next/link";
import Image from "next/image";
import { Icon } from "./icons";
import { shop, whatsapp } from "../lib/shop";
import { box, products } from "../lib/menu";
import { assetPath } from "../lib/assets";

export function WhatsAppLink({ className = "button button-primary", children = "Écrire sur WhatsApp", message }) {
  return <a className={className} href={whatsapp(message)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={22} />{children}</a>;
}

export function Intro({ eyebrow, title, children }) {
  return (
    <div className="section-intro">
      <p className="eyebrow ruled">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="intro-copy">{children}</p>}
    </div>
  );
}

export function PageHeading({ eyebrow, title, children }) {
  return (
    <div className="page-heading">
      <div className="shell">
        <p className="eyebrow ruled">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="intro-copy">{children}</p>
      </div>
    </div>
  );
}

export function MenuSection() {
  return (
    <section className="menu-section section-space" id="croissants" aria-labelledby="menu-title">
      <div className="shell">
        <div className="section-intro">
          <p className="eyebrow ruled">La carte</p>
          <h2 id="menu-title">Les croissants <em>de la maison</em></h2>
          <p className="intro-copy">Six recettes, du chocolat fondant au croissant brunch salé.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <Image src={assetPath("/images/" + product.id + ".jpg")} alt={product.name} fill sizes="(max-width: 580px) 92vw, (max-width: 880px) 45vw, 360px" style={{objectPosition: product.photoPosition}} unoptimized />
                <span className="product-type">{product.type}</span>
              </div>
              <div className="product-copy">
                <div className="product-name"><h3>{product.name}</h3><span className="price">{product.price} <small>DH</small></span></div>
                <p>{product.filling}</p>
                <Link className="product-order" href={"/contact?croissant=" + product.id + "#commande"} aria-label={"Commander " + product.name}><Icon name="plus" size={16} /> Commander</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorySection({ full = false }) {
  return (
    <section className="story-section section-space" id="maison">
      <div className="shell story-grid">
        <div className="story-photo">
          <Image src={assetPath("/images/hero.jpg")} alt="Croissants au beurre dorés sur une nappe en lin" fill sizes="(max-width: 780px) 92vw, 565px" />
        </div>
        <div className="story-copy">
          <p className="eyebrow"><Icon name="sparkle" size={15} /> Notre maison</p>
          <h2>Une pause gourmande <em>à Casablanca.</em></h2>
          <p>Chez Pâtisserie Yassmine, tout part d’un croissant bien doré. On aime le bruit du feuilletage quand on y croque et la douceur d’une crème généreuse. C’est notre façon de rendre les petites pauses de la journée plus gourmandes.</p>
          {full && <p>Pour le café du matin, le déjeuner ou un goûter à partager, la carte passe du croissant salé au dessert. Pistache, tiramisu, fruits rouges ou chocolat, choisissez le vôtre selon l’envie du moment.</p>}
          <Link href={full ? "/carte" : "/notre-maison"} className="button button-outline">{full ? "Découvrir la carte" : "Entrer dans la maison"}</Link>
        </div>
      </div>
    </section>
  );
}

export function BoxSection() {
  return (
    <section className="box-section section-space" id="coffret">
      <div className="shell box-inner">
        <div className="box-copy">
          <p className="eyebrow"><Icon name="pastry" size={20} /> À partager</p>
          <h2>Le Coffret <em>Découverte</em></h2>
          <p>Un de chaque croissant de la carte, à partager au bureau, en famille ou entre amis.</p>
          <div className="box-action"><strong>{box.price} DH</strong><Link href="/contact?croissant=coffret#commande" className="button button-primary">Commander le coffret</Link></div>
        </div>
        <div className="box-photos">
          <div><Image src={assetPath("/images/crookie.jpg")} alt="Crookies aux pépites de chocolat" fill sizes="270px" unoptimized /></div>
          <div><Image src={assetPath("/images/pistache.jpg")} alt="Croissants fourrés à la pistache" fill sizes="270px" unoptimized /></div>
        </div>
      </div>
    </section>
  );
}

export function OrderInvite() {
  return (
    <section className="order-invite section-space" id="commande">
      <div className="shell">
        <Intro eyebrow="Sur commande" title={<>On vous prépare <em>votre sélection&nbsp;?</em></>}>
          Choisissez vos croissants et envoyez votre demande. On vous confirme la disponibilité avant le retrait.
        </Intro>
        <div className="center-actions">
          <Link className="button button-primary" href="/contact#commande"><Icon name="bag" size={19} /> Faire une commande</Link>
          <WhatsAppLink className="button button-outline">WhatsApp</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}

export function VisitSection() {
  return (
    <section className="visit-section" id="visite">
      <div className="shell visit-inner">
        <div className="visit-heading"><p className="eyebrow">Casablanca</p><h2>On vous <em>attend.</em></h2></div>
        <div className="visit-detail"><Icon name="pin" /><div><h3>Notre adresse</h3><p>{shop.address}<br />{shop.neighborhood}, {shop.city}</p><small>Adresse fictive</small></div></div>
        <div className="visit-detail"><Icon name="clock" /><div><h3>Nos horaires</h3><p>Tous les jours<br />{shop.open} – {shop.close}</p></div></div>
        <WhatsAppLink />
      </div>
    </section>
  );
}
