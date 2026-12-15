import { ExternalLink } from "@/components/Links";
import {
  containerClass,
  primaryButtonClass,
  secondaryOnDarkClass,
  sectionTitleOnDarkClass,
} from "@/components/styles";
import { rafiHref, site } from "@/config/site";

export function SanRafael() {
  return (
    <section
      id="san-rafael-360"
      aria-labelledby="san-rafael-360-titulo"
      className="bg-petroleum py-16 text-cream sm:py-20"
    >
      <div className={containerClass}>
        <h2 id="san-rafael-360-titulo" className={sectionTitleOnDarkClass}>
          San Rafael 360, un proyecto de Diestra
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
          <p>
            San Rafael 360 es el portal de comercios y turismo de San Rafael, Mendoza, que
            creamos y operamos. Ahí los vecinos y turistas encuentran dónde comer, dormir,
            comprar y qué hacer. También es donde probamos y usamos lo que ofrecemos: fichas
            de negocios, el plan Premium, anuncios en Meta para clientes y Rafi, nuestro
            asistente con IA, que responde consultas sobre la ciudad.
          </p>
          <p>
            Probá a Rafi: entrá a{" "}
            <ExternalLink href={site.sr360Url} className="underline underline-offset-4">
              sanrafael360.com
            </ExternalLink>{" "}
            y preguntale, por ejemplo, &quot;¿Dónde puedo comer sushi esta noche?&quot; o
            &quot;¿Qué bodegas puedo visitar?&quot;.
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ExternalLink href={site.sr360Url} className={`${primaryButtonClass} w-full sm:w-auto`}>
            Visitar San Rafael 360
          </ExternalLink>
          <ExternalLink href={rafiHref()} className={`${secondaryOnDarkClass} w-full sm:w-auto`}>
            Probar a Rafi
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
