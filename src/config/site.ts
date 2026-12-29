export const site = {
  name: "Diestra",
  descriptor: "Agencia digital de IA",
  url: "https://diestra.ar",
  title: "Diestra · Agencia digital de IA para pymes",
  description:
    "Presencia en Google, asistentes de IA para WhatsApp y automatizaciones para pymes y comercios de Argentina. Precios claros y alguien que responde.",
  whatsappNumber: "5491167059202", // WhatsApp de Diestra: +54 9 11 6705-9202
  whatsappMessage: "Hola, quiero saber más sobre los servicios de Diestra.",
  whatsappDisplay: "+54 9 11 6705-9202", // número como se muestra en el pie de página y en contacto
  telephone: "+5491167059202",
  email: "hola@diestra.ar",
  showEmail: true, // casilla hola@diestra.ar activa (reenvío ImprovMX) desde el 15/12/2026
  sr360Url: "https://sanrafael360.com",
  netopicsUrl: "https://netopics.net.ar",
  netopicsInstagramUrl: "https://www.instagram.com/netopicsit/",
  rafiUrl: "", // [COMPLETAR] enlace directo a Rafi; si está vacío, usar sr360Url
  instagram: "", // [COMPLETAR]
  linkedin: "https://www.linkedin.com/in/diegocristianalonso/",
  showPrices: true, // precios aprobados por Diego el 15/12/2026; si más adelante es false, todos los precios se muestran como "Consultanos"
  priceCurrencyNote: "Precios en pesos argentinos", // se muestra debajo de las condiciones de la sección Servicios. No agregar menciones a IVA.
  indexable: true, // sitio lanzado el 15/12/2026; robots.txt permite todo y las páginas son indexables
  location: "San Rafael, Mendoza, Argentina",
} as const;

export function whatsappHref(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappBaseHref() {
  return `https://wa.me/${site.whatsappNumber}`;
}

export function rafiHref() {
  return site.rafiUrl || site.sr360Url;
}

export function displayPrice(amount: string) {
  return site.showPrices ? amount : "Consultanos";
}

export function socialProfiles() {
  const profiles: { label: string; href: string }[] = [];

  if (site.instagram) {
    profiles.push({ label: "Instagram", href: site.instagram });
  }

  if (site.linkedin) {
    profiles.push({ label: "LinkedIn de Diego Alonso", href: site.linkedin });
  }

  return profiles;
}
