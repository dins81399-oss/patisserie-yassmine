import { BoxSection, MenuSection, PageHeading } from "../../components/storefront";

export const metadata = { title: "La carte" };

export default function Carte() {
  return (
    <>
      <PageHeading eyebrow="Pâtisserie Yassmine" title={<>La <em>carte</em></>}>Découvrez nos croissants sucrés et salés, à commander à la pièce ou en coffret.</PageHeading>
      <MenuSection />
      <BoxSection />
    </>
  );
}
