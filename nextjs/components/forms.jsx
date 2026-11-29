"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "./icons";
import { orderItems } from "../lib/menu";

function useFormRequest(kind) {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function send(fields) {
    setStatus({ state: "pending", message: "Envoi en cours…" });
    try {
      const response = await fetch("/api/formulaires", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...fields }),
      });
      const result = await response.json();
      setStatus({ state: response.ok ? "success" : "error", message: result.message });
      return response.ok;
    } catch {
      setStatus({ state: "error", message: "La connexion a été interrompue. Réessayez dans un instant." });
      return false;
    }
  }

  function showError(message) {
    setStatus({ state: "error", message });
  }

  return { status, send, showError };
}

function Submit({ status, children, icon }) {
  return (
    <>
      <button className="button button-primary submit-button" type="submit" disabled={status.state === "pending"}>
        <Icon name={icon} size={19} /> {status.state === "pending" ? "Envoi en cours…" : children}
      </button>
      <p className={"form-status " + status.state} role="status" aria-live="polite">{status.message}</p>
    </>
  );
}

export function FormsFromProductLink({ whatsappUrl }) {
  const croissant = useSearchParams().get("croissant");
  const selected = orderItems.find(({ id }) => id === croissant)?.id;
  return <Forms key={selected || "new-order"} selected={selected} whatsappUrl={whatsappUrl} />;
}

export function Forms({ selected, whatsappUrl }) {
  const [quantities, setQuantities] = useState(selected ? { [selected]: 1 } : {});
  const order = useFormRequest("commande");
  const contact = useFormRequest("contact");
  const total = orderItems.reduce((sum, item) => sum + (quantities[item.id] || 0) * item.price, 0);

  function openWhatsApp(lines) {
    window.location.assign(whatsappUrl + "?text=" + encodeURIComponent(lines.filter(Boolean).join("\n")));
  }

  function changeQuantity(id, delta) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(0, Math.min(50, (current[id] || 0) + delta)),
    }));
  }

  async function submitOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const items = Object.fromEntries(Object.entries(quantities).filter(([, quantity]) => quantity > 0));
    if (!Object.keys(items).length) {
      order.showError("Choisissez au moins un croissant ou un coffret.");
      return;
    }
    const fields = Object.fromEntries(new FormData(form));
    if (whatsappUrl) {
      const selection = orderItems.filter(({ id }) => items[id]);
      openWhatsApp([
        "Bonjour Pâtisserie Yassmine, je souhaite passer une commande.",
        ...selection.map(({ id, name }) => items[id] + " × " + name),
        "Total estimé : " + total + " DH",
        "Nom : " + fields.name,
        "Téléphone : " + fields.phone,
        fields.email && "E-mail : " + fields.email,
        fields.message && "Retrait : " + fields.message,
      ]);
      return;
    }
    const sent = await order.send({ ...fields, items });
    if (sent) {
      setQuantities({});
      form.reset();
    }
  }

  async function submitContact(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    if (whatsappUrl) {
      openWhatsApp([
        "Bonjour Pâtisserie Yassmine,",
        fields.message,
        "Nom : " + fields.name,
        fields.email && "E-mail : " + fields.email,
      ]);
      return;
    }
    if (await contact.send(fields)) form.reset();
  }

  return (
    <div className="shell section-space form-grid">
      <section id="commande" className="form-panel">
        <p className="eyebrow"><Icon name="bag" size={19} /> Retrait à la pâtisserie</p>
        <h2>Votre <em>commande</em></h2>
        <p className="form-intro">{whatsappUrl ? "Vérifiez votre commande et envoyez-la dans WhatsApp pour confirmer le retrait." : "Nous vous contacterons pour confirmer la disponibilité et le retrait."}</p>
        <form onSubmit={submitOrder}>
          <fieldset className="order-list">
            <legend>Choisissez vos croissants</legend>
            {orderItems.map(({ id, name, price }) => {
              const quantity = quantities[id] || 0;
              return (
                <div className="order-line" key={id}>
                  <span>{name}</span><span className="order-price">{price} DH</span>
                  <div className="quantity" role="group" aria-label={"Quantité pour " + name}>
                    <button type="button" onClick={() => changeQuantity(id, -1)} disabled={!quantity || order.status.state === "pending"} aria-label={"Retirer un " + name}><Icon name="minus" size={15} /></button>
                    <output aria-label={"Nombre de " + name}>{quantity}</output>
                    <button type="button" onClick={() => changeQuantity(id, 1)} disabled={quantity === 50 || order.status.state === "pending"} aria-label={"Ajouter un " + name}><Icon name="plus" size={15} /></button>
                  </div>
                </div>
              );
            })}
            <p className="order-total"><span>Total estimé</span><strong aria-live="polite">{total} DH</strong></p>
          </fieldset>
          <div className="input-pair">
            <label>Votre nom<input name="name" autoComplete="name" required maxLength={90} /></label>
            <label>Téléphone<input name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={24} /></label>
          </div>
          <label>Votre e-mail <small>(facultatif)</small><input name="email" type="email" autoComplete="email" maxLength={180} /></label>
          <label>Précisions sur le retrait <small>(facultatif)</small><textarea name="message" rows={3} maxLength={1200} /></label>
          <Submit status={order.status} icon={whatsappUrl ? "whatsapp" : "bag"}>{whatsappUrl ? "Continuer sur WhatsApp" : "Envoyer ma commande"}</Submit>
        </form>
      </section>

      <section id="message" className="form-panel contact-panel">
        <p className="eyebrow"><Icon name="mail" size={19} /> Une question&nbsp;?</p>
        <h2>Écrivez-<em>nous</em></h2>
        <p className="form-intro">Pour une question sur la carte ou une demande particulière, laissez-nous un message.</p>
        <form onSubmit={submitContact}>
          <label>Votre nom<input name="name" autoComplete="name" required maxLength={90} /></label>
          <label>Votre e-mail {whatsappUrl && <small>(facultatif)</small>}<input name="email" type="email" autoComplete="email" required={!whatsappUrl} maxLength={180} /></label>
          <label>Votre message<textarea name="message" rows={6} required maxLength={1200} /></label>
          <Submit status={contact.status} icon={whatsappUrl ? "whatsapp" : "mail"}>{whatsappUrl ? "Continuer sur WhatsApp" : "Envoyer le message"}</Submit>
        </form>
      </section>
    </div>
  );
}
