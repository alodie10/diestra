import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppLink } from "@/components/Links";
import { containerClass, primaryButtonClass } from "@/components/styles";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La página que buscás no existe o cambió de dirección.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main id="contenido" tabIndex={-1} className="flex-1 bg-cream py-20">
      <div className={containerClass}>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-petroleum">
          Página no encontrada
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">
          La página que buscás no existe o cambió de dirección.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={`${primaryButtonClass} w-full sm:w-auto`}>
            Volver al inicio
          </Link>
          <WhatsAppLink
            origen="404"
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full border-2 border-petroleum px-5 py-3 text-center text-base font-medium text-petroleum sm:w-auto"
          >
            Escribinos por WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </main>
  );
}
