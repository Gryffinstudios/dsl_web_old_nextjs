import Image from "next/image";
import manifest from "@/data/images.json";

type Manifest = Record<string, { w: number; h: number }>;
const images = manifest as Manifest;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  fill?: boolean;
  /** Above-the-fold image: load eagerly, high priority, preloaded. */
  priority?: boolean;
};

/** Optimised WebP image from public/img, sized from the generated manifest. */
export function Img({ name, alt, sizes, className, fill, priority }: Props) {
  const meta = images[name];
  if (!meta) throw new Error(`Unknown image "${name}"`);
  const src = `/img/${name}/${meta.w}`;
  const common = {
    src,
    sizes: sizes ?? (fill ? "100vw" : `(max-width: ${meta.w}px) 100vw, ${meta.w}px`),
    className,
    quality: 80,
    ...(priority
      ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const }
      : { loading: "lazy" as const }),
  };
  return fill ? (
    <Image {...common} alt={alt} fill />
  ) : (
    <Image {...common} alt={alt} width={meta.w} height={meta.h} />
  );
}

export function hasImage(name: string | null | undefined): name is string {
  return !!name && name in images;
}

export function imageSize(name: string) {
  return images[name];
}
