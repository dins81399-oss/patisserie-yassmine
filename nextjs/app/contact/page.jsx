import { Suspense } from "react";
import { Forms, FormsFromProductLink } from "../../components/forms";
import { PageHeading, VisitSection } from "../../components/storefront";
import { orderItems } from "../../lib/menu";
import { shop } from "../../lib/shop";

export const metadata = { title: "Contact et commande" };

export default async function Contact({ searchParams }) {
  let forms;
  if (process.env.GITHUB_PAGES_BASE_PATH) {
    forms = (
      <Suspense fallback={<Forms whatsappUrl={shop.whatsappUrl} />}>
        <FormsFromProductLink whatsappUrl={shop.whatsappUrl} />
      </Suspense>
    );
  } else {
    const { croissant } = await searchParams;
    const selected = orderItems.find(({ id }) => id === croissant)?.id;
    forms = <Forms key={selected || "new-order"} selected={selected} />;
  }
  return (
    <>
      <PageHeading eyebrow="Pâtisserie Yassmine" title={<>Contact & <em>commande</em></>}>Préparez votre commande à retirer ou écrivez-nous pour toute question.</PageHeading>
      {forms}
      <VisitSection />
    </>
  );
}
