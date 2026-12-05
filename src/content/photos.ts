import type { StaticImageData } from "next/image";

// The café's photos (free to use, from Unsplash). Until a photo is added, its spot shows a
// warm placeholder, so the page always looks finished.
export type PhotoSlot = "hero" | "about" | "gallery1" | "gallery2" | "gallery3" | "gallery4";

export const photos: Partial<Record<PhotoSlot, { image: StaticImageData; alt: { en: string; es: string } }>> = {};
