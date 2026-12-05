// Everything about Café Nogal, in English and Spanish. Café Nogal is an imaginary
// business: a concept website by LOGICYN Digital Solutions. The address and phone are
// samples (555-01xx numbers are reserved for fiction), and there are no made-up reviews.

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const cafe = {
  name: "Café Nogal",
  phone: "(555) 010-0123",
  phoneHref: "tel:+15550100123",
  address: { line1: "100 Sample Street", line2: "Your Town, USA" },
  logicynUrl: { en: "https://logicyn-website.vercel.app/our-work", es: "https://logicyn-website.vercel.app/es/nuestro-trabajo" },
};

type MenuItem = { name: string; description?: string; price: number };
type MenuSection = { title: string; items: MenuItem[] };

const text = {
  en: {
    meta: {
      title: "Café Nogal · Coffee & homemade food",
      description: "A neighborhood café for coffee, breakfast and lunch. A concept website by LOGICYN Digital Solutions.",
    },
    nav: { menu: "Menu", about: "About", visit: "Visit", order: "Order for pickup", language: "Language", skip: "Skip to content" },
    hero: {
      title: "Good coffee. Homemade food. Every morning.",
      subtitle: "Your neighborhood café for breakfast, lunch and everything in between.",
      menu: "See the menu",
      order: "Order for pickup",
    },
    highlights: [
      { title: "Locally roasted", text: "Coffee from a roaster down the road." },
      { title: "Baked every morning", text: "Croissants, conchas and muffins, fresh daily." },
      { title: "Breakfast all day", text: "Because mornings don't always start at 8." },
    ],
    about: {
      eyebrow: "About us",
      title: "A small café with a big welcome",
      text: [
        "Café Nogal is the kind of place where the barista knows your order and the pastries are still warm. We cook simple food with good ingredients, from classic breakfasts to Latin favorites.",
        "Stop by for a quick coffee, stay for lunch, or order ahead and pick it up on your way.",
      ],
    },
    menu: {
      eyebrow: "Menu",
      title: "Made fresh, every day",
      note: "Ask about dairy-free milk and gluten-free options.",
      sections: [
        {
          title: "Coffee",
          items: [
            { name: "Espresso", price: 3 },
            { name: "Cappuccino", price: 4.25 },
            { name: "Latte", description: "Vanilla or caramel +$0.75", price: 4.75 },
            { name: "Horchata latte", description: "Espresso, horchata, cinnamon", price: 5.25 },
            { name: "Cold brew", price: 4.5 },
          ],
        },
        {
          title: "Breakfast",
          items: [
            { name: "Avocado toast", description: "Sourdough, egg, chili flakes", price: 9.5 },
            { name: "Breakfast burrito", description: "Eggs, potatoes, cheese, salsa verde", price: 10.5 },
            { name: "Buttermilk pancakes", description: "Maple syrup and berries", price: 9 },
            { name: "Yogurt & granola", description: "Honey and seasonal fruit", price: 7 },
          ],
        },
        {
          title: "Lunch",
          items: [
            { name: "Cuban sandwich", description: "Roast pork, ham, Swiss, pickles", price: 13 },
            { name: "Chicken pesto panini", price: 12.5 },
            { name: "Garden salad", description: "Add chicken +$3", price: 11 },
            { name: "Soup of the day", description: "With bread", price: 7.5 },
          ],
        },
        {
          title: "Pastries",
          items: [
            { name: "Butter croissant", price: 3.75 },
            { name: "Concha", description: "Mexican sweet bread", price: 3 },
            { name: "Guava & cheese pastry", price: 4 },
            { name: "Blueberry muffin", price: 3.5 },
          ],
        },
      ] as MenuSection[],
    },
    gallery: { eyebrow: "Gallery", title: "From our kitchen" },
    visit: {
      eyebrow: "Visit us",
      title: "Come say hello",
      hoursTitle: "Hours",
      hours: [
        { days: "Monday – Friday", time: "7:00 AM – 3:00 PM" },
        { days: "Saturday", time: "8:00 AM – 4:00 PM" },
        { days: "Sunday", time: "8:00 AM – 2:00 PM" },
      ],
      addressTitle: "Address",
      phoneTitle: "Call or order ahead",
      order: "Call to order for pickup",
    },
    concept: {
      badge: "Concept website",
      text: "This is a concept website designed and built by LOGICYN Digital Solutions to show what a café website can look like. Café Nogal is not a real business; the address, phone number and prices are examples.",
      link: "See more work by LOGICYN",
    },
  },
  es: {
    meta: {
      title: "Café Nogal · Café y comida casera",
      description: "Un café de barrio para desayunar, almorzar y tomar un buen café. Sitio web conceptual de LOGICYN Digital Solutions.",
    },
    nav: { menu: "Menú", about: "Nosotros", visit: "Visítanos", order: "Pide para llevar", language: "Idioma", skip: "Ir al contenido" },
    hero: {
      title: "Buen café. Comida casera. Cada mañana.",
      subtitle: "Tu café de barrio para desayunar, almorzar y todo lo que va en medio.",
      menu: "Ver el menú",
      order: "Pide para llevar",
    },
    highlights: [
      { title: "Tostado local", text: "Café de un tostador aquí cerca." },
      { title: "Horneado cada mañana", text: "Croissants, conchas y muffins, frescos cada día." },
      { title: "Desayuno todo el día", text: "Porque las mañanas no siempre empiezan a las 8." },
    ],
    about: {
      eyebrow: "Nosotros",
      title: "Un café pequeño con una gran bienvenida",
      text: [
        "Café Nogal es ese lugar donde el barista ya sabe lo que vas a pedir y el pan sigue calientito. Cocinamos comida sencilla con buenos ingredientes, desde desayunos clásicos hasta favoritos latinos.",
        "Pasa por un café rápido, quédate a almorzar o pide con anticipación y recógelo de camino.",
      ],
    },
    menu: {
      eyebrow: "Menú",
      title: "Hecho fresco, todos los días",
      note: "Pregunta por leches sin lácteos y opciones sin gluten.",
      sections: [
        {
          title: "Café",
          items: [
            { name: "Espresso", price: 3 },
            { name: "Capuchino", price: 4.25 },
            { name: "Latte", description: "Vainilla o caramelo +$0.75", price: 4.75 },
            { name: "Latte de horchata", description: "Espresso, horchata, canela", price: 5.25 },
            { name: "Cold brew", price: 4.5 },
          ],
        },
        {
          title: "Desayuno",
          items: [
            { name: "Pan con aguacate", description: "Pan de masa madre, huevo, chile en hojuelas", price: 9.5 },
            { name: "Burrito de desayuno", description: "Huevo, papas, queso, salsa verde", price: 10.5 },
            { name: "Hotcakes", description: "Miel de maple y frutos rojos", price: 9 },
            { name: "Yogur con granola", description: "Miel y fruta de temporada", price: 7 },
          ],
        },
        {
          title: "Almuerzo",
          items: [
            { name: "Sándwich cubano", description: "Cerdo asado, jamón, queso suizo, pepinillos", price: 13 },
            { name: "Panini de pollo al pesto", price: 12.5 },
            { name: "Ensalada de la huerta", description: "Agrega pollo +$3", price: 11 },
            { name: "Sopa del día", description: "Con pan", price: 7.5 },
          ],
        },
        {
          title: "Pan dulce",
          items: [
            { name: "Croissant de mantequilla", price: 3.75 },
            { name: "Concha", price: 3 },
            { name: "Pastelito de guayaba y queso", price: 4 },
            { name: "Muffin de arándanos", price: 3.5 },
          ],
        },
      ] as MenuSection[],
    },
    gallery: { eyebrow: "Galería", title: "De nuestra cocina" },
    visit: {
      eyebrow: "Visítanos",
      title: "Ven a saludarnos",
      hoursTitle: "Horario",
      hours: [
        { days: "Lunes a viernes", time: "7:00 a. m. – 3:00 p. m." },
        { days: "Sábado", time: "8:00 a. m. – 4:00 p. m." },
        { days: "Domingo", time: "8:00 a. m. – 2:00 p. m." },
      ],
      addressTitle: "Dirección",
      phoneTitle: "Llama o pide con anticipación",
      order: "Llama para pedir para llevar",
    },
    concept: {
      badge: "Sitio web conceptual",
      text: "Este es un sitio web conceptual diseñado y desarrollado por LOGICYN Digital Solutions para mostrar cómo puede verse el sitio de un café. Café Nogal no es un negocio real; la dirección, el teléfono y los precios son de ejemplo.",
      link: "Ver más trabajos de LOGICYN",
    },
  },
};

export type CafeText = (typeof text)["en"];
export const getText = (locale: Locale): CafeText => text[locale];

export const formatPrice = (n: number) => `$${n.toFixed(2)}`;
