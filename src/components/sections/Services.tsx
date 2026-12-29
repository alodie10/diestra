import { ExternalLink, WhatsAppLink } from "@/components/Links";
import { containerClass, primaryButtonClass, sectionTitleClass } from "@/components/styles";
import {
  combos,
  conditions,
  sanRafaelOffer,
  services,
  servicesIntro,
} from "@/config/plans";
import { displayPrice, site } from "@/config/site";

export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="bg-cream py-16 sm:py-20"
    >
      <div className={containerClass}>
        <h2 id="servicios-titulo" className={sectionTitleClass}>
          {servicesIntro.title}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{servicesIntro.lede}</p>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.name}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-petroleum bg-white p-5"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight text-balance text-petroleum">
                {service.name}
              </h3>
              <p className="mt-1 font-medium">{service.tagline}</p>
              <p className="mt-4 flex-1 text-base leading-relaxed">{service.description}</p>
              {service.sample ? (
                <p className="mt-3">
                  <ExternalLink
                    href={service.sample.href}
                    className="font-medium text-petroleum underline underline-offset-4"
                  >
                    {service.sample.label}
                  </ExternalLink>
                </p>
              ) : null}
              <p className="mt-4">
                {service.showPriceLabel !== false ? (
                  <span className="font-medium">Precio: </span>
                ) : null}
                {displayPrice(service.price)}
              </p>
              {service.extra ? (
                <p className="mt-1">
                  <span className="font-medium">{service.extraLabel} </span>
                  {displayPrice(service.extra)}
                </p>
              ) : null}
              <WhatsAppLink
                message={service.message}
                origen="servicios"
                servicio={service.name}
                className={`${primaryButtonClass} mt-5 w-full`}
              >
                {service.button}
              </WhatsAppLink>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-petroleum bg-white p-5 sm:p-8">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-balance text-petroleum">
            {sanRafaelOffer.title}
          </h3>
          <p className="mt-4 max-w-3xl leading-relaxed">
            {sanRafaelOffer.before}
            {displayPrice(sanRafaelOffer.price)}
            {sanRafaelOffer.after}
          </p>
          <ExternalLink
            href={site.sr360Url}
            className={`${primaryButtonClass} mt-5 w-full sm:w-auto`}
          >
            {sanRafaelOffer.button}
          </ExternalLink>
        </div>

        <h3 className="mt-10 font-display text-2xl font-semibold text-petroleum">Combos</h3>
        <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-5 leading-relaxed">
          {combos.map((combo) => (
            <li key={combo.name}>
              {combo.name}: {displayPrice(combo.detail)}
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-3xl leading-relaxed">{conditions}</p>
        <p className="mt-3 max-w-3xl leading-relaxed">{site.priceCurrencyNote}.</p>
      </div>
    </section>
  );
}
