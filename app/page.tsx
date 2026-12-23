import { CollectionPanels } from "@/widgets/CollectionPanels";
import { ExclusiveStyles } from "@/widgets/ExclusiveStyles";
import { HomeHero } from "@/widgets/HomeHero";
import { Services } from "@/widgets/Services";
import { TintLens } from "@/widgets/TintLens";
import { WinterEdit } from "@/widgets/WinterEdit";

export default function Home() {
  return (
    <>
      <HomeHero />
      {/* Slides over the hero, which stays in place on wide screens. */}
      <div className="relative bg-white">
        <CollectionPanels />
        <WinterEdit />
        <ExclusiveStyles />
        <TintLens />
        <Services />
      </div>
    </>
  );
}
