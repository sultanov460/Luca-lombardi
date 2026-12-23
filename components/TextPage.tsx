import Image from "next/image";
import { ReactNode } from "react";
import { Container } from "./Container";

interface Props {
  title: string;
  sections: { heading: string; text: ReactNode }[];
}

export const TextPage = ({ title, sections }: Props) => (
  <>
    <header className="grid bg-olive text-white md:h-[62svh] md:min-h-[460px] md:grid-cols-[1.2fr_1fr]">
      <div className="gutter flex items-end py-12">
        <h1 className="display text-5xl lg:text-7xl xl:text-8xl">{title}</h1>
      </div>
      <div className="unveil relative min-h-72 overflow-hidden">
        <Image
          src="/women/cashmere-coat.png"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover object-[50%_25%]"
        />
      </div>
    </header>
    <Container className="py-10 md:py-16">
      {sections.map((s) => (
        <section
          key={s.heading}
          className="reveal grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_2fr] md:gap-10"
        >
          <h2 className="display text-3xl">{s.heading}</h2>
          <p className="max-w-[62ch] text-lg leading-relaxed">{s.text}</p>
        </section>
      ))}
    </Container>
  </>
);
