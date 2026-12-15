import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { containerClass, proseClass, sectionTitleClass } from "@/components/styles";

const diegoPhotoPath = path.join(process.cwd(), "public", "diego.jpg");
const hasDiegoPhoto = existsSync(diegoPhotoPath);

export function Who() {
  return (
    <section id="quien" aria-labelledby="quien-titulo" className="bg-white py-16 sm:py-20">
      <div className={containerClass}>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_18rem]">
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
          {hasDiegoPhoto ? (
            <Image
              src="/diego.jpg"
              alt="Diego Alonso, fundador de Diestra y creador de San Rafael 360"
              width={640}
              height={800}
              sizes="(min-width: 768px) 18rem, 100vw"
              className="h-auto w-full rounded-2xl border border-petroleum object-cover"
            />
          ) : (
            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-petroleum bg-cream p-6 text-center">
              [COMPLETAR: foto de Diego]
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
