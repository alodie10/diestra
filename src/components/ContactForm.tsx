"use client";

import { track } from "@vercel/analytics";
import { useState, type FormEvent } from "react";
import { whatsappHref } from "@/config/site";
import { primaryButtonClass } from "@/components/styles";

type FieldName = "nombre" | "negocio" | "ciudad" | "interes";
type Errors = Partial<Record<FieldName, string>>;

const fieldOrder: FieldName[] = ["nombre", "negocio", "ciudad", "interes"];

function clean(value: FormDataEntryValue | null) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} role="alert" className="mt-1 text-sm text-button">
      {message}
    </p>
  );
}

const inputClass =
  "mt-1 w-full min-h-12 rounded-xl border border-petroleum bg-white px-3 py-3 text-base text-carbon";

export function ContactForm({ interests }: { interests: readonly string[] }) {
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nombre = clean(data.get("nombre"));
    const negocio = clean(data.get("negocio"));
    const ciudad = clean(data.get("ciudad"));
    const interes = clean(data.get("interes"));
    const mensaje = clean(data.get("mensaje"));
    const nextErrors: Errors = {};

    if (!nombre) {
      nextErrors.nombre = "Ingresá tu nombre.";
    }
    if (!negocio) {
      nextErrors.negocio = "Ingresá el nombre del negocio.";
    }
    if (!ciudad) {
      nextErrors.ciudad = "Ingresá la ciudad.";
    }
    if (!interes) {
      nextErrors.interes = "Elegí qué te interesa.";
    }

    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const text = [
      `Hola, soy ${nombre} de ${negocio} (${ciudad}).`,
      `Me interesa: ${interes}.`,
      mensaje,
    ]
      .filter((part) => part.length > 0)
      .join(" ");

    track("envio_formulario", { interes });

    const anchor = document.createElement("a");
    anchor.href = whatsappHref(text);
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 rounded-2xl border border-petroleum bg-white p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="nombre" className="block font-medium text-petroleum">
            Nombre
            <span className="sr-only"> (obligatorio)</span>
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.nombre)}
            aria-describedby={errors.nombre ? "nombre-error" : undefined}
            className={inputClass}
          />
          <FieldError id="nombre-error" message={errors.nombre} />
        </div>
        <div>
          <label htmlFor="negocio" className="block font-medium text-petroleum">
            Nombre del negocio
            <span className="sr-only"> (obligatorio)</span>
          </label>
          <input
            id="negocio"
            name="negocio"
            type="text"
            autoComplete="organization"
            aria-required="true"
            aria-invalid={Boolean(errors.negocio)}
            aria-describedby={errors.negocio ? "negocio-error" : undefined}
            className={inputClass}
          />
          <FieldError id="negocio-error" message={errors.negocio} />
        </div>
        <div>
          <label htmlFor="ciudad" className="block font-medium text-petroleum">
            Ciudad
            <span className="sr-only"> (obligatorio)</span>
          </label>
          <input
            id="ciudad"
            name="ciudad"
            type="text"
            autoComplete="address-level2"
            aria-required="true"
            aria-invalid={Boolean(errors.ciudad)}
            aria-describedby={errors.ciudad ? "ciudad-error" : undefined}
            className={inputClass}
          />
          <FieldError id="ciudad-error" message={errors.ciudad} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="interes" className="block font-medium text-petroleum">
            ¿Qué te interesa?
            <span className="sr-only"> (obligatorio)</span>
          </label>
          <select
            id="interes"
            name="interes"
            autoComplete="off"
            aria-required="true"
            aria-invalid={Boolean(errors.interes)}
            aria-describedby={errors.interes ? "interes-error" : undefined}
            defaultValue=""
            className={inputClass}
          >
            <option value="">Elegí una opción</option>
            {interests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
          <FieldError id="interes-error" message={errors.interes} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="mensaje" className="block font-medium text-petroleum">
            Mensaje <span className="font-normal">(opcional)</span>
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={4}
            autoComplete="off"
            className={inputClass}
          />
        </div>
      </div>
      <button
        type="submit"
        className={`${primaryButtonClass} mt-5 w-full sm:w-auto`}
        aria-describedby="whatsapp-ayuda"
      >
        Enviar por WhatsApp
      </button>
      <p id="whatsapp-ayuda" className="mt-3 text-sm leading-relaxed text-carbon">
        Se abre WhatsApp con tu mensaje ya escrito. Lo enviás vos desde tu teléfono.
      </p>
    </form>
  );
}
