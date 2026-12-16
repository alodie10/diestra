"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/Links";
import { containerClass, primaryButtonClass } from "@/components/styles";

const navLinks = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#como-trabajamos", label: "Cómo trabajamos" },
  { href: "/#san-rafael-360", label: "San Rafael 360" },
  { href: "/#preguntas", label: "Preguntas" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <header
      className="sticky top-0 z-40 border-b border-petroleum bg-cream"
      onKeyDown={onKeyDown}
    >
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 py-3">
          <Link href="/#inicio" className="inline-flex shrink-0">
            <Image
              src="/logo.svg"
              alt="Diestra"
              width={1134}
              height={338}
              unoptimized
              priority
              className="h-10 w-auto md:h-11"
            />
          </Link>
          <nav className="hidden items-center xl:flex" aria-label="Secciones">
            {navLinks.map((link, index) => (
              <span key={link.href} className="inline-flex items-center">
                {index > 0 ? (
                  <span aria-hidden="true" className="px-2.5 text-terracotta">
                    ·
                  </span>
                ) : null}
                <Link
                  href={link.href}
                  className="inline-flex min-h-12 items-center font-medium text-petroleum"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>
          <WhatsAppLink
            origen="encabezado"
            className={`${primaryButtonClass} max-md:hidden shrink-0`}
          >
            Escribinos por WhatsApp
          </WhatsAppLink>
          <button
            type="button"
            className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-petroleum xl:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((current) => !current)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            {open ? (
              <CloseIcon className="size-6" />
            ) : (
              <MenuIcon className="size-6" />
            )}
          </button>
        </div>
        <div className="pb-3 md:hidden">
          <WhatsAppLink origen="menu_movil" className={`${primaryButtonClass} w-full`}>
            Escribinos por WhatsApp
          </WhatsAppLink>
        </div>
        <nav
          id={menuId}
          aria-label="Secciones"
          className={
            open
              ? "flex flex-col border-t border-petroleum py-2 xl:hidden"
              : "hidden"
          }
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-12 items-center font-medium text-petroleum"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
