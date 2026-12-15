import type { Metadata } from "next";
import { containerClass, proseClass, sectionTitleClass } from "@/components/styles";
import { site } from "@/config/site";

const description =
  "Los datos que nos mandás por WhatsApp o por el formulario (nombre, negocio, ciudad y mensaje) los usamos solo para responderte y conversar sobre nuestros servicios.";

export const metadata: Metadata = {
  title: "Privacidad",
  description,
  alternates: {
    canonical: `${site.url}/privacidad`,
  },
  openGraph: {
    url: `${site.url}/privacidad`,
    title: "Privacidad · Diestra",
    description,
  },
};

export default function PrivacyPage() {
  return (
    <main id="contenido" tabIndex={-1} className="flex-1 bg-cream py-16 sm:py-20">
      <div className={containerClass}>
        <h1 className={sectionTitleClass}>Privacidad</h1>
        <p className={`${proseClass} mt-6`}>
          Los datos que nos mandás por WhatsApp o por el formulario (nombre, negocio, ciudad
          y mensaje) los usamos solo para responderte y conversar sobre nuestros servicios. No
          los vendemos ni los compartimos con terceros para publicidad. Si querés que los
          borremos, escribinos a{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-petroleum underline underline-offset-4"
          >
            {site.email}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
