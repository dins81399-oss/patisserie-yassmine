import nodemailer from "nodemailer";
import { orderItems } from "../../../lib/menu";

export const runtime = "nodejs";

function readText(value, max) {
  return typeof value === "string" && value.length <= max ? value.trim() : "";
}

function reply(message, status) {
  return Response.json({ message }, { status });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return reply("Le formulaire est illisible.", 400);
  }

  const kind = body?.kind;
  if (kind !== "commande" && kind !== "contact") {
    return reply("Formulaire inconnu.", 400);
  }

  const name = readText(body.name, 90);
  const phone = readText(body.phone, 24);
  const email = readText(body.email, 180);
  const message = readText(body.message, 1200);
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneIsValid = /^\+?[0-9 ().-]+$/.test(phone) && phone.replace(/\D/g, "").length >= 8;

  if (!name || (body.email && !emailIsValid) || (kind === "contact" && (!emailIsValid || !message)) || (kind === "commande" && !phoneIsValid)) {
    return reply("Vérifiez votre nom, vos coordonnées et les champs obligatoires.", 400);
  }

  let orderSummary = "";
  if (kind === "commande") {
    if (!body.items || typeof body.items !== "object" || Array.isArray(body.items)) {
      return reply("Choisissez au moins un croissant ou un coffret.", 400);
    }

    const lines = [];
    let total = 0;
    for (const [id, quantity] of Object.entries(body.items)) {
      const item = orderItems.find((product) => product.id === id);
      if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        return reply("Vérifiez les quantités de votre commande.", 400);
      }
      const subtotal = item.price * quantity;
      lines.push(quantity + " × " + item.name + " — " + subtotal + " DH");
      total += subtotal;
    }

    if (!lines.length) return reply("Choisissez au moins un croissant ou un coffret.", 400);
    orderSummary = "\n\n" + lines.join("\n") + "\n\nTotal estimé : " + total + " DH";
  }

  const user = process.env.GMAIL_USER?.trim();
  const to = process.env.MAIL_TO?.trim() || user;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");

  if (!user || !to || !pass) {
    return reply("L’envoi par e-mail n’est pas encore configuré. Vous pouvez nous joindre sur WhatsApp.", 503);
  }

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 12_000,
    greetingTimeout: 12_000,
    socketTimeout: 20_000,
  });

  const details = [
    "Nom : " + name,
    phone && "Téléphone : " + phone,
    email && "E-mail : " + email,
  ].filter(Boolean).join("\n");

  try {
    await transport.sendMail({
      from: { name: "Pâtisserie Yassmine", address: user },
      to,
      replyTo: email || undefined,
      subject: kind === "commande" ? "Nouvelle commande — Pâtisserie Yassmine" : "Nouveau message — Pâtisserie Yassmine",
      text: details + orderSummary + (message ? "\n\n" + message : ""),
    });
    return reply(kind === "commande" ? "Demande envoyée. Nous vous contacterons pour confirmer le retrait." : "Votre message a bien été envoyé.", 200);
  } catch (error) {
    console.error("Email delivery failed", error.code);
    return reply("L’e-mail n’a pas pu être envoyé. Réessayez ou contactez-nous sur WhatsApp.", 502);
  }
}
