import Image from "next/image";

export function PhotographicTruck({
  className,
  sizes,
  priority = false,
}: {
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={className} aria-hidden="true">
      <div className="truck-shadow" />
      <Image
        className="truck-body"
        src="/images/moving-flatbed.webp"
        alt=""
        width={2172}
        height={724}
        sizes={sizes}
        priority={priority}
      />
      <span className="truck-rim rear-rim" />
      <span className="truck-rim front-rim" />
    </div>
  );
}
