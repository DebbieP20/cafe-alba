import type { StaticImageData } from "next/image";
import avocadoToast from "@/assets/photos/avocado-toast.webp";
import cafeCounter from "@/assets/photos/cafe-counter.webp";
import croissants from "@/assets/photos/croissants.webp";
import heroLatte from "@/assets/photos/hero-latte.webp";
import icedCoffee from "@/assets/photos/iced-coffee.webp";

// The café's photos, free to use from Unsplash (Unsplash License). No shop names or logos
// may appear in them: Café Nogal is imaginary. A spot without a photo shows a warm
// placeholder; gallery spots without one are left out.
export type PhotoSlot = "hero" | "about" | "gallery1" | "gallery2" | "gallery3" | "gallery4";

export const photos: Partial<Record<PhotoSlot, { image: StaticImageData; alt: { en: string; es: string }; credit: string }>> = {
  hero: {
    image: heroLatte,
    alt: { en: "Milk being poured into a cappuccino to make latte art.", es: "Leche vertida en un capuchino formando arte latte." },
    credit: "Fahmi Fakhrudin",
  },
  about: {
    image: cafeCounter,
    alt: {
      en: "A cozy coffee bar with an espresso machine, hanging lights and shelves of cups.",
      es: "Una barra de café acogedora con máquina de espresso, lámparas colgantes y repisas con tazas.",
    },
    credit: "Nafinia Putra",
  },
  gallery1: {
    image: avocadoToast,
    alt: { en: "Avocado toast topped with a fried egg and chili flakes.", es: "Pan con aguacate, huevo frito y chile en hojuelas." },
    credit: "Ben Kolde",
  },
  gallery2: {
    image: icedCoffee,
    alt: { en: "An iced latte in a glass on a wooden table.", es: "Un latte helado en un vaso sobre una mesa de madera." },
    credit: "Laughing Zhu",
  },
  gallery3: {
    image: croissants,
    alt: { en: "Fresh butter and almond croissants on a cooling rack.", es: "Croissants de mantequilla y de almendra recién horneados sobre una rejilla." },
    credit: "Mahyar Motebassem",
  },
};

export const gallerySlots = (["gallery1", "gallery2", "gallery3", "gallery4"] as const).filter((s) => photos[s]);

/** Photographers, for the credits line in the footer. */
export const photoCredits = [...new Set(Object.values(photos).map((p) => p!.credit))];
