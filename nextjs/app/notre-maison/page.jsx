import { PageHeading, StorySection, VisitSection } from "../../components/storefront";

export const metadata = { title: "Notre maison" };

export default function NotreMaison() {
  return (
    <>
      <PageHeading eyebrow="Pâtisserie Yassmine" title={<>Notre <em>maison</em></>}>Le plaisir d’un croissant généreux, au cœur de Casablanca.</PageHeading>
      <StorySection full />
      <VisitSection />
    </>
  );
}
