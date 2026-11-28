import { Forms } from "../../components/forms";
import { PageHeading, VisitSection } from "../../components/storefront";
import { orderItems } from "../../lib/menu";

export const metadata = { title: "Contact et commande" };

export default async function Contact({ searchParams }) {
  const { croissant } = await searchParams;
  const selected = orderItems.find(({ id }) => id === croissant)?.id;
  return (
    <>
      <PageHeading eyebrow="Pâtisserie Yassmine" title={<>Contact & <em>commande</em></>}>Préparez votre commande à retirer ou écrivez-nous pour toute question.</PageHeading>
      <Forms key={selected || "new-order"} selected={selected} />
      <VisitSection />
    </>
  );
}
