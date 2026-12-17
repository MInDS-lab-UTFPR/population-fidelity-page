import type { PaperFigure as Figure } from "@/content/figures";

export function PaperFigure({
  figure,
  className,
  eager = false,
  children,
}: {
  figure: Figure;
  className?: string;
  eager?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className={["paper-figure", className].filter(Boolean).join(" ")}>
      <picture>
        <source
          media="(max-width: 760px)"
          srcSet={figure.phone.src}
          width={figure.phone.width}
          height={figure.phone.height}
        />
        <img
          src={figure.src}
          width={figure.width}
          height={figure.height}
          loading={eager ? "eager" : "lazy"}
          alt={figure.alt}
        />
      </picture>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
