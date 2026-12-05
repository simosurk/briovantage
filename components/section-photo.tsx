import Image from "next/image";

type PhotoLabel = "Campaign" | "Creator" | "Brand team";

export function SectionPhoto({
  src,
  alt,
  width,
  height,
  label,
  priority = false,
  frame = "bleed",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: PhotoLabel;
  priority?: boolean;
  frame?: "bleed" | "closing";
}) {
  const closing = frame === "closing";
  return (
    <figure className={closing ? "photo photo-closing" : "photo photo-bleed"}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={
          closing ? "(min-width: 800px) 40rem, calc(100vw - 2.5rem)" : "100vw"
        }
        style={{ width: "100%", height: "auto", display: "block" }}
      />
      {label ? (
        <figcaption className={closing ? "photo-label" : "shell photo-label"}>{label}</figcaption>
      ) : null}
    </figure>
  );
}
