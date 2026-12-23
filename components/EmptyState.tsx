import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  text?: string;
  action: { label: string; href: string };
  src: string;
}

/** A message beside a photo, for pages that have nothing to list yet. */
export const EmptyState = ({ title, text, action, src }: Props) => (
  <div className="grid md:min-h-[calc(100svh-7.5rem)] md:grid-cols-2">
    <div className="gutter flex flex-col items-start justify-center py-16">
      <h1 className="display text-6xl lg:text-8xl">{title}</h1>
      {text && (
        <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-soft">
          {text}
        </p>
      )}
      <Link href={action.href} className="btn mt-8">
        {action.label}
      </Link>
    </div>
    <div className="unveil relative min-h-96 overflow-hidden">
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-[50%_20%]"
      />
    </div>
  </div>
);
