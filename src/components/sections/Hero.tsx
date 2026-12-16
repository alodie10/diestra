import { WhatsAppLink } from "@/components/Links";
import {
  containerClass,
  primaryButtonClass,
  secondaryOnDarkClass,
} from "@/components/styles";
import { site } from "@/config/site";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="bg-petroleum text-cream">
      <div className={`${containerClass} pt-10 pb-8 sm:py-20 lg:py-24`}>
        <p className="font-medium">{site.descriptor}</p>
        <h1
          id="inicio-titulo"
          className="mt-4 max-w-4xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          Tu mano derecha digital, con IA trabajando para tu negocio.
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed sm:text-lg">
          Hacemos que te encuentren en Google, que nadie se quede sin respuesta en
          WhatsApp y que recuperes horas. Para pymes y comercios de San Rafael y de
          todo el país, con precios claros y alguien que responde.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppLink origen="inicio" className={`${primaryButtonClass} w-full sm:w-auto`}>
            Escribinos por WhatsApp
          </WhatsAppLink>
          <a href="#servicios" className={`${secondaryOnDarkClass} w-full sm:w-auto`}>
            Ver servicios
          </a>
        </div>
        <p className="mt-6 pr-20 text-base md:pr-0">
          Sin permanencia. Tus cuentas quedan siempre a tu nombre.
        </p>
      </div>
    </section>
  );
}
