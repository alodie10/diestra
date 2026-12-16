import type { ReactNode } from "react";
import { TrackedLink, type AnalyticsDatos } from "@/components/TrackedLink";
import { whatsappHref } from "@/config/site";

type WhatsAppLinkProps = {
  message?: string;
  className?: string;
  children: ReactNode;
  origen?: string;
  servicio?: string;
};

export function WhatsAppLink({
  message,
  className,
  children,
  origen,
  servicio,
}: WhatsAppLinkProps) {
  const datos: AnalyticsDatos =
    servicio === undefined
      ? { origen: origen ?? "otro" }
      : { origen: origen ?? "otro", servicio };

  return (
    <TrackedLink
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      evento="clic_whatsapp"
      datos={datos}
    >
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </TrackedLink>
  );
}

type ExternalLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  evento?: string;
  datos?: AnalyticsDatos;
};

export function ExternalLink({ href, className, children, evento, datos }: ExternalLinkProps) {
  if (evento) {
    return (
      <TrackedLink
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        evento={evento}
        datos={datos}
      >
        {children}
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </TrackedLink>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}
