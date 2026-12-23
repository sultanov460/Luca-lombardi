import clsx from "clsx";
import { ReactNode } from "react";

interface ContainerProps {
  className?: string;
  children: ReactNode;
  id?: string;
}

export const Container = ({ children, className, id }: ContainerProps) => (
  <div className={clsx("gutter mx-auto max-w-[1680px]", className)} id={id}>
    {children}
  </div>
);
