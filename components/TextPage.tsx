import { ReactNode } from "react";
import { Container } from "./Container";

interface Props {
  title: string;
  sections: { heading: string; text: ReactNode }[];
}

export const TextPage = ({ title, sections }: Props) => (
  <Container className="py-12 md:py-20">
    <h1 className="display max-w-[16ch] text-5xl md:text-8xl">{title}</h1>
    <div className="mt-12 md:mt-20">
      {sections.map((s) => (
        <section
          key={s.heading}
          className="reveal grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_2fr] md:gap-10"
        >
          <h2 className="display text-3xl">{s.heading}</h2>
          <p className="max-w-[62ch] text-lg leading-relaxed">{s.text}</p>
        </section>
      ))}
    </div>
  </Container>
);
