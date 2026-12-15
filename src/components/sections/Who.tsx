import Image from "next/image";
import { containerClass, proseClass, sectionTitleClass } from "@/components/styles";

export function Who() {
  return (
    <section id="quien" aria-labelledby="quien-titulo" className="bg-white py-16 sm:py-20">
      <div className={containerClass}>
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 id="quien-titulo" className={sectionTitleClass}>
              Quién está detrás de Diestra
            </h2>
            <p className={`${proseClass} mt-6`}>
              Soy Diego Alonso, fundador de Diestra y creador de San Rafael 360. Vengo de
              gestionar proyectos y servicios de IT para una multinacional de logística, en
              un entorno de unos 30 países, y aplico ese método a negocios chicos: procesos
              claros, seguimiento y reportes, con trato cercano.
            </p>
          </div>
          <Image
            src="/diego.jpg"
            alt="Diego Alonso, fundador de Diestra"
            width={800}
            height={800}
            sizes="(min-width: 768px) 208px, 176px"
            className="size-44 shrink-0 rounded-full border-2 border-petroleum object-cover md:size-52"
          />
        </div>
      </div>
    </section>
  );
}
