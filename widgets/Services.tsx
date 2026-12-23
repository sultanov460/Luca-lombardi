import Image from "next/image";

const services = [
  {
    title: "Free shipping",
    text: "On every order, with no minimum. Returns and exchanges are easy too.",
  },
  {
    title: "Secure payment",
    text: "You pay on Stripe's own checkout page. Card details never reach our servers.",
  },
  {
    title: "Orders in your account",
    text: "Follow each order's status, and cancel it yourself until it is paid.",
  },
];

export const Services = () => (
  <section className="grid bg-olive text-white md:grid-cols-2">
    <div className="parallax relative min-h-80 overflow-hidden md:min-h-[620px]">
      <Image
        src="/new-collection.png"
        alt="Coats, blazers and leather bags on a rail"
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover sepia-[0.35]"
      />
    </div>
    <div className="gutter flex flex-col">
      {services.map((s, i) => (
        <div
          key={s.title}
          className={`flex grow flex-col justify-center py-9 ${i > 0 ? "border-t border-white/25" : ""}`}
        >
          <h2 className="display text-4xl xl:text-6xl">{s.title}</h2>
          <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-white/90">
            {s.text}
          </p>
        </div>
      ))}
    </div>
  </section>
);
