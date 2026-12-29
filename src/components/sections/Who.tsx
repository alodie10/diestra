import Image from "next/image";
import { containerClass, proseClass, sectionTitleClass } from "@/components/styles";

const team = [
  {
    name: "Diego Alonso",
    role: "Fundador y socio · Proyectos, IA y automatizaciones",
    photo: "/diego.jpg",
    alt: "Diego Alonso, fundador y socio de Diestra",
    bio: "Soy Diego Alonso, fundador de Diestra y creador de San Rafael 360. Vengo de gestionar proyectos y servicios de IT para una multinacional de logística, en un entorno de unos 30 países, y aplico ese método a negocios chicos: procesos claros, seguimiento y reportes, con trato cercano.",
  },
  {
    name: "Alejandro Alonso",
    role: "Socio · Contenido y juegos",
    photo: "/alejandro.jpg",
    alt: "Alejandro Alonso, socio de Diestra",
    bio: "Soy Alejandro Alonso, periodista de ciencia y tecnología, y escritor. Tengo más de treinta años de experiencia poniendo las palabras al servicio de la generación de negocios, y ayudando a quienes están detrás de ellos a expresar su propuesta de valor.",
  },
] as const;

export function Who() {
  return (
    <section id="quien" aria-labelledby="quien-titulo" className="bg-white py-16 sm:py-20">
      <div className={containerClass}>
        <h2 id="quien-titulo" className={sectionTitleClass}>
          Quiénes están detrás de Diestra
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {team.map((person) => (
            <article key={person.name}>
              <Image
                src={person.photo}
                alt={person.alt}
                width={800}
                height={800}
                sizes="(min-width: 768px) 208px, 176px"
                className="size-44 shrink-0 rounded-full border-2 border-petroleum object-cover md:size-52"
              />
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-petroleum">
                {person.name}
              </h3>
              <p className="mt-1 font-medium">{person.role}</p>
              <p className={`${proseClass} mt-4`}>{person.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
