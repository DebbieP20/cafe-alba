import { CoffeeIcon } from "lucide-react";
import Image from "next/image";
import { type PhotoSlot, photos } from "@/content/photos";
import type { Locale } from "@/content/cafe";
import { cn } from "@/lib/utils";

/** A café photo, or a warm placeholder until the photo is added. */
export function Photo({
  slot,
  locale,
  sizes,
  priority,
  className,
}: {
  slot: PhotoSlot;
  locale: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const photo = photos[slot];
  if (!photo) {
    return (
      <div aria-hidden className={cn("grid place-items-center bg-linear-to-br from-latte to-[#d9c4a6] text-roast/40", className)}>
        <CoffeeIcon className="size-12" />
      </div>
    );
  }
  return (
    <Image
      src={photo.image}
      alt={photo.alt[locale]}
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      className={cn("object-cover", className)}
    />
  );
}
