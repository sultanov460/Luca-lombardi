import { CollectionPanels } from "@/widgets/CollectionPanels";
import { ExclusiveStyles } from "@/widgets/ExclusiveStyles";
import { HomeHero } from "@/widgets/HomeHero";
import { NewArrivals } from "@/widgets/NewArrivals";
import { Services } from "@/widgets/Services";
import { WinterEdit } from "@/widgets/WinterEdit";

// Refresh the new arrivals every five minutes.
export const revalidate = 300;

export default function Home() {
  return (
    <>
      <HomeHero />
      <CollectionPanels />
      <WinterEdit />
      <ExclusiveStyles />
      <NewArrivals />
      <Services />
    </>
  );
}
