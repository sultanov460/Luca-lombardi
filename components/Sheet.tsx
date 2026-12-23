"use client";

import { ReactNode, useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side: "left" | "right";
  children: ReactNode;
}

/** A side panel on top of the page: focus trap and Escape come from <dialog>. */
export const Sheet = ({ open, onClose, title, side, children }: SheetProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{ "--from": side === "right" ? "100%" : "-100%" } as React.CSSProperties}
      className={`sheet w-[min(100vw,460px)] ${side === "right" ? "ml-auto!" : ""}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line py-3 pr-3 pl-6">
          <h2 className="display text-3xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title.toLowerCase()}`}
            className="grid size-11 place-items-center transition-transform duration-500 hover:rotate-90"
          >
            <FiX size={22} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
};
