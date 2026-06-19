import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://martechiphone.com.ar",
    defaultLocale: "es",
  },
  business: {
    name: "MarTech iPhone",
    legalName: "MarTech iPhone Mar del Plata",
    logoText: "MarTech",
    logo: "/logo.jpg",
    phone: "+54 223 544-8546",
    whatsapp: "542235448546",
    address: "Mar del Plata, Buenos Aires",
    instagram: "martech.iphone",
  },
  brand: {
    headingFont: "Sora",
    bodyFont: "Geist",
  },
  sections: ["hero", "offerings", "about", "contact"],
  hero: {
    eyebrow: {
      es: "iPhones en Mar del Plata",
      en: "iPhones in Mar del Plata",
    },
    title: {
      es: "Tu próximo iPhone te está esperando",
      en: "Your next iPhone is waiting for you",
    },
    subtitle: {
      es: "iPhones sellados y seminuevos, servicio técnico y garantía. Atención personalizada y envíos a todo el país.",
      en: "Sealed and pre-owned iPhones, technical service and warranty. Personalized attention and nationwide shipping.",
    },
    ctaText: {
      es: "Consultá por WhatsApp",
      en: "Ask on WhatsApp",
    },
    backgroundImage: "/hero.jpg",
  },
  offerings: {
    kind: "services",
    title: {
      es: "Lo que ofrecemos",
      en: "What we offer",
    },
    subtitle: {
      es: "Equipos, servicio y respaldo en un solo lugar.",
      en: "Devices, service and support in one place.",
    },
    items: [
      {
        name: { es: "iPhones sellados y seminuevos", en: "Sealed & pre-owned iPhones" },
        description: {
          es: "Equipos nuevos en caja o seminuevos revisados, listos para usar.",
          en: "Brand-new boxed or inspected pre-owned units, ready to use.",
        },
        icon: "seal",
      },
      {
        name: { es: "Servicio técnico", en: "Technical service" },
        description: {
          es: "Reparación y diagnóstico a cargo de especialistas en iPhone.",
          en: "Repairs and diagnostics handled by iPhone specialists.",
        },
        icon: "wrench",
      },
      {
        name: { es: "Productos con garantía", en: "Products with warranty" },
        description: {
          es: "Cada equipo y accesorio sale con garantía y respaldo real.",
          en: "Every device and accessory comes with real warranty and support.",
        },
        icon: "shield",
      },
    ],
    image: "/promo.jpg",
    perks: [
      {
        label: { es: "Envíos a todo el país", en: "Nationwide shipping" },
        description: {
          es: "Recibí tu iPhone donde estés, con seguimiento.",
          en: "Get your iPhone wherever you are, with tracking.",
        },
        icon: "truck",
      },
      {
        label: { es: "Atención personalizada", en: "Personalized attention" },
        description: {
          es: "Te asesoramos uno a uno para que elijas el equipo justo.",
          en: "We advise you one on one so you pick the right device.",
        },
        icon: "concierge",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Quiénes somos",
      en: "About us",
    },
    title: {
      es: "Especialistas en iPhone en Mar del Plata",
      en: "iPhone specialists in Mar del Plata",
    },
    body: {
      es: [
        "MarTech iPhone nació de la pasión por la tecnología Apple y de las ganas de que comprar un iPhone en Mar del Plata sea simple, transparente y sin riesgos.",
        "Te asesoramos de equipo a equipo para que elijas el modelo justo, revisamos cada unidad antes de entregarla y te acompañamos después de la compra con servicio técnico y garantía. Comprás con confianza y te vas tranquilo.",
      ],
      en: [
        "MarTech iPhone was born from a passion for Apple technology and the goal of making buying an iPhone in Mar del Plata simple, transparent and risk-free.",
        "We advise you device to device so you choose the right model, inspect every unit before handing it over, and stay with you after the sale with technical service and warranty. You buy with confidence and leave with peace of mind.",
      ],
    },
    highlights: [
      { value: "Garantía", label: { es: "En todos los equipos", en: "On every device" } },
      { value: "Envíos", label: { es: "A todo el país", en: "Nationwide" } },
      { value: "1 a 1", label: { es: "Atención personalizada", en: "Personal attention" } },
    ],
    image: "/about.png",
  },
  contact: {
    title: {
      es: "Hablemos de tu próximo iPhone",
      en: "Let's talk about your next iPhone",
    },
    subtitle: {
      es: "Escribinos por WhatsApp y te asesoramos al toque. Coordinamos entrega en Mar del Plata o envío a todo el país.",
      en: "Message us on WhatsApp and we'll advise you right away. We arrange pickup in Mar del Plata or nationwide shipping.",
    },
    whatsappMessage: {
      es: "¡Hola MarTech! Quiero hacer una consulta sobre un iPhone.",
      en: "Hi MarTech! I'd like to ask about an iPhone.",
    },
  },
  seo: {
    title: {
      es: "MarTech iPhone — iPhones, servicio técnico y garantía en Mar del Plata",
      en: "MarTech iPhone — iPhones, repair service and warranty in Mar del Plata",
    },
    description: {
      es: "Comprá iPhones sellados y seminuevos en Mar del Plata. Servicio técnico, garantía, atención personalizada y envíos a todo el país. Escribinos por WhatsApp.",
      en: "Buy sealed and pre-owned iPhones in Mar del Plata. Technical service, warranty, personalized attention and nationwide shipping. Message us on WhatsApp.",
    },
    keywords: [
      "iphone mar del plata",
      "comprar iphone",
      "iphone seminuevo",
      "servicio tecnico iphone",
      "reparacion iphone",
      "martech iphone",
    ],
    ogImage: "/promo.jpg",
  },
};
