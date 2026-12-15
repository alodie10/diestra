import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppLink } from "@/components/Links";
import { containerClass, primaryButtonClass, sectionTitleClass } from "@/components/styles";
import { interests } from "@/config/plans";
import { site, whatsappHref } from "@/config/site";

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-white py-16 sm:py-20">
      <div className={containerClass}>
        <div className="max-w-3xl">
          <h2 id="contacto-titulo" className={sectionTitleClass}>
            Contanos qué necesita tu negocio.
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            Escribinos por WhatsApp o dejanos tus datos. Te respondemos y coordinamos una
            charla corta, sin compromiso.
          </p>
          <WhatsAppLink className={`${primaryButtonClass} mt-6 w-full sm:w-auto`}>
            Escribinos por WhatsApp
          </WhatsAppLink>
          <p className="mt-4">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center font-medium text-petroleum underline underline-offset-4"
            >
              {site.whatsappDisplay}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
          <ContactForm interests={interests} />
          <p className="mt-4">
            <Link
              href="/privacidad"
              className="inline-flex min-h-12 items-center font-medium text-petroleum underline underline-offset-4"
            >
              Privacidad
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
