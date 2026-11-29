const phone = process.env.SHOP_PHONE || "0691250233";
const digits = phone.replace(/\D/g, "");
const whatsappNumber = digits.startsWith("00")
  ? digits.slice(2)
  : digits.startsWith("0")
    ? "212" + digits.slice(1)
    : digits;

export const shop = {
  name: "Pâtisserie Yassmine",
  phone,
  phoneDisplay: /^\d{10}$/.test(phone) ? phone.match(/.{2}/g).join(" ") : phone,
  phoneHref: "+" + whatsappNumber,
  whatsappUrl: "https://wa.me/" + whatsappNumber,
  address: process.env.SHOP_ADDRESS || "24, rue des Jasmins",
  neighborhood: process.env.SHOP_NEIGHBORHOOD || "Quartier Gauthier",
  city: process.env.SHOP_CITY || "Casablanca",
  open: process.env.SHOP_OPEN || "07:00",
  close: process.env.SHOP_CLOSE || "23:00",
};

export function whatsapp(message = "Bonjour Pâtisserie Yassmine !") {
  return shop.whatsappUrl + "?text=" + encodeURIComponent(message);
}
