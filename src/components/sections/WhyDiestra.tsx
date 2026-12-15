import { containerClass, sectionTitleClass } from "@/components/styles";

const reasons = [
  "No te lo contamos, lo hacemos todos los días. Creamos y operamos San Rafael 360, un portal con fichas de comercios, plan premium, anuncios en Meta y un asistente con IA propio, Rafi.",
  "La IA es la herramienta, no el discurso. Usamos IA para contenidos, asistentes y automatizaciones, siempre con revisión de una persona.",
  "Precios claros. Sabés cuánto pagás antes de empezar.",
  "Hablás con quien hace el trabajo.",
];

export function WhyDiestra() {
  return (
    <section id="por-que" aria-labelledby="por-que-titulo" className="bg-cream py-16 sm:py-20">
      <div className={containerClass}>
        <h2 id="por-que-titulo" className={sectionTitleClass}>
          Por qué Diestra
        </h2>
        <ul className="mt-8 max-w-3xl space-y-4">
          {reasons.map((reason) => (
            <li key={reason} className="border-l-4 border-terracotta pl-4 leading-relaxed">
              {reason}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
