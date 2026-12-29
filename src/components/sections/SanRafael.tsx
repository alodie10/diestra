import { ExternalLink } from "@/components/Links";
import {
  containerClass,
  primaryButtonClass,
  secondaryOnDarkClass,
  sectionTitleOnDarkClass,
} from "@/components/styles";
import { rafiHref, site } from "@/config/site";

const projectCardClass =
  "flex flex-col rounded-2xl border border-cream/40 p-5 sm:p-8";
const projectTitleClass =
  "font-display text-2xl font-semibold tracking-tight text-balance text-cream";
const projectButtonsClass = "mt-auto flex flex-col gap-3 pt-8";

export function SanRafael() {
  return (
    <section
      id="san-rafael-360"
      aria-labelledby="san-rafael-360-titulo"
      className="bg-petroleum py-16 text-cream sm:py-20"
    >
      <div className={containerClass}>
        <h2 id="san-rafael-360-titulo" className={sectionTitleOnDarkClass}>
          Dónde se ve nuestro trabajo
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className={projectCardClass}>
            <h3 className={projectTitleClass}>San Rafael 360, un proyecto de Diestra</h3>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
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
            <div className={projectButtonsClass}>
              <ExternalLink
                href={site.sr360Url}
                className={`${primaryButtonClass} w-full`}
              >
                Visitar San Rafael 360
              </ExternalLink>
              <ExternalLink
                href={rafiHref()}
                className={`${secondaryOnDarkClass} w-full`}
              >
                Probar a Rafi
              </ExternalLink>
            </div>
          </article>

          <article className={projectCardClass}>
            <h3 className={projectTitleClass}>NeTopics, el medio de Alejandro Alonso</h3>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              <p>
                NeTopics es un medio sobre tecnología, cultura pop e intereses personales,
                escrito por Alejandro Alonso, socio de Diestra.
              </p>
              <p>
                Desde Diestra administramos sus redes: tomamos las notas publicadas y las
                convertimos en reels para Instagram, con la identidad del medio.
              </p>
            </div>
            <div className={projectButtonsClass}>
              <ExternalLink
                href={site.netopicsUrl}
                className={`${primaryButtonClass} w-full`}
              >
                Visitar NeTopics
              </ExternalLink>
              <ExternalLink
                href={site.netopicsInstagramUrl}
                className={`${secondaryOnDarkClass} w-full`}
              >
                Ver en Instagram
              </ExternalLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
