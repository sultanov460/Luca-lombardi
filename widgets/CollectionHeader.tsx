import { SceneCanvas } from "@/components/SceneCanvas";
import type { Scene } from "@/lib/scenes";

interface Props {
  title: string;
  description: string;
  scene: Scene;
}

export const CollectionHeader = ({ title, description, scene }: Props) => (
  <header className="relative flex h-[58svh] min-h-96 items-end overflow-hidden text-white">
    <SceneCanvas scenes={[scene]} full />
    <div className="absolute inset-0 bg-linear-to-t from-black/55 to-transparent to-70%" />
    <div className="gutter relative pb-8 md:pb-12">
      <h1 className="display text-7xl md:text-[clamp(6rem,11vw,11rem)]">
        <span className="line-mask">
          <span>{title}</span>
        </span>
      </h1>
      <p className="rise mt-4 max-w-[52ch] text-lg [--i:3]">{description}</p>
    </div>
  </header>
);
