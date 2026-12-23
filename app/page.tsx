import { ExclusiveStyles } from "@/widgets/ExclusiveStyles";
import { HomeHero } from "@/widgets/HomeHero";
import { Services } from "@/widgets/Services";
import { WinterEdit } from "@/widgets/WinterEdit";

export default function Home() {
  return (
    <>
      <HomeHero />
      <WinterEdit />
      <ExclusiveStyles />
      <Services />
    </>
  );
}
