import { containerClass, proseClass, sectionTitleClass } from "@/components/styles";

const steps = [
  {
    title: "Charlamos.",
    body: "Una conversación corta por WhatsApp o videollamada, sin compromiso. Vemos qué necesita tu negocio y te decimos qué conviene hacer primero y cuánto sale.",
  },
  {
    title: "Nos das acceso, no contraseñas.",
    body: "Te invitamos como corresponde en cada plataforma (por ejemplo, como administrador de tu perfil de Google). Tus cuentas siguen siendo tuyas.",
  },
  {
    title: "Armamos y ponemos en marcha.",
    body: "Configuramos tu perfil, tus contenidos o tu asistente con la información de tu negocio, y lo revisás antes de que salga.",
  },
  {
    title: "Seguimos y te informamos.",
    body: "Mantenemos todo al día y te mandamos informes simples con lo que se puede medir: visitas y llamadas desde Google, reseñas y consultas atendidas.",
  },
];

export function HowWeWork() {
  return (
    <section
      id="como-trabajamos"
      aria-labelledby="como-trabajamos-titulo"
      className="bg-white py-16 sm:py-20"
    >
      <div className={containerClass}>
        <h2 id="como-trabajamos-titulo" className={sectionTitleClass}>
          Cómo trabajamos
        </h2>
        <ol className="mt-8 grid list-none gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-2xl border border-petroleum bg-cream p-5">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-petroleum font-display text-cream"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold text-petroleum">{step.title}</h3>
                <p className="mt-2 leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={`${proseClass} mt-8`}>
          Trabajamos a distancia con negocios de cualquier punto del país, por WhatsApp y videollamada.
        </p>
      </div>
    </section>
  );
}
