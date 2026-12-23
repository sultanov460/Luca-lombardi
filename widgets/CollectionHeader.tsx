import Image from "next/image";

interface Props {
  title: string;
  description: string;
  src: string;
}

export const CollectionHeader = ({ title, description, src }: Props) => (
  <header className="relative flex h-[50svh] min-h-88 items-end overflow-hidden bg-ink text-white">
    <div className="parallax absolute inset-0">
      <Image src={src} alt="" fill priority sizes="100vw" className="object-cover sepia-[0.45]" />
    </div>
    <div className="absolute inset-0 bg-cognac/35 mix-blend-multiply" />
    <div className="absolute inset-0 bg-linear-to-t from-ink/85 to-transparent to-80%" />
    <div className="gutter relative pb-8 md:pb-12">
      <h1 className="display text-6xl md:text-8xl">
        <span className="line-mask">
          <span>{title}</span>
        </span>
      </h1>
      <p className="rise mt-4 max-w-[52ch] text-lg [--i:3]">{description}</p>
    </div>
  </header>
);
