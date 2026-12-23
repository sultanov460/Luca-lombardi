import { Container } from "@/components/Container";

const services = [
  { title: "Free shipping", text: "On every order, with no minimum. Returns and exchanges are easy too." },
  { title: "Secure payment", text: "You pay on Stripe's own checkout page. Card details never reach our servers." },
  { title: "Orders in your account", text: "Follow each order's status, and cancel it yourself until it is paid." },
];

export const Services = () => (
  <section className="py-20 md:py-28">
    <Container className="grid gap-10 md:grid-cols-3 md:gap-[5vw]">
      {services.map((s) => (
        <div key={s.title} className="reveal border-t border-ink pt-5">
          <h2 className="display text-3xl lg:text-4xl">{s.title}</h2>
          <p className="mt-3 max-w-[38ch] leading-relaxed text-soft">{s.text}</p>
        </div>
      ))}
    </Container>
  </section>
);
