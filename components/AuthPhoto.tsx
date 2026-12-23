import Image from "next/image";

export const AuthPhoto = () => (
  <div className="unveil relative hidden overflow-hidden bg-mist lg:block">
    <Image src="/women/cashmere-coat.png" alt="" fill sizes="50vw" priority className="object-cover object-top" />
  </div>
);
