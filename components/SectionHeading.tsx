import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, text, align = "left" }: Props) {
  const centered = align === "center";
  return (
    <Reveal blur className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-primary-700">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-primary-950 sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
    </Reveal>
  );
}
