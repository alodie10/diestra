import { containerClass, proseClass, sectionTitleClass } from "@/components/styles";

const items = [
  "Tu perfil de Google está incompleto o desactualizado. Horarios viejos, pocas fotos y reseñas sin responder.",
  "No llegás a contestar WhatsApp. Te preguntan precios, horarios o disponibilidad a cualquier hora, y algunas consultas se enfrían.",
  "Las redes están paradas y no tenés tiempo para ocuparte.",
];

export function Problem() {
  return (
    <section id="problema" aria-labelledby="problema-titulo" className="bg-white py-16 sm:py-20">
      <div className={containerClass}>
        <h2 id="problema-titulo" className={sectionTitleClass}>
          ¿Te pasa alguna de estas?
        </h2>
        <ul className="mt-8 max-w-3xl list-disc space-y-4 pl-5 leading-relaxed">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={`${proseClass} mt-8 font-medium`}>
          No hace falta que aprendas a usar todas las herramientas. De eso nos ocupamos nosotros.
        </p>
      </div>
    </section>
  );
}
