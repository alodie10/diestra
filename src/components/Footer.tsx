import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/Links";
import { TrackedLink } from "@/components/TrackedLink";
import { containerClass } from "@/components/styles";
import { site, socialProfiles, whatsappBaseHref } from "@/config/site";

export function Footer() {
  const profiles = socialProfiles();

  return (
    <footer className="bg-petroleum pb-28 text-cream md:pb-12">
      <div className={`${containerClass} py-12`}>
        <Image
          src="/logo-blanco.svg"
          alt="Diestra"
          width={1134}
          height={338}
          unoptimized
          className="h-12 w-auto"
        />
        <p className="mt-3 font-display text-xl font-medium">{site.descriptor}</p>
        <ul className="mt-6 space-y-1">
          <li>
            <TrackedLink
              href={whatsappBaseHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center underline underline-offset-4"
              evento="clic_whatsapp"
              datos={{ origen: "pie" }}
            >
              WhatsApp: {site.whatsappDisplay}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </TrackedLink>
          </li>
          {site.showEmail ? (
            <li>
              <TrackedLink
                href={`mailto:${site.email}`}
                className="inline-flex min-h-12 items-center underline underline-offset-4"
                evento="clic_email"
                datos={{ origen: "pie" }}
              >
                Correo: {site.email}
              </TrackedLink>
            </li>
          ) : null}
          <li className="inline-flex min-h-12 items-center">
            Ubicación: {site.location}
          </li>
        </ul>
        {profiles.length > 0 ? (
          <ul className="mt-4 space-y-1">
            {profiles.map((profile) => (
              <li key={profile.label}>
                <ExternalLink
                  href={profile.href}
                  className="inline-flex min-h-12 items-center underline underline-offset-4"
                  evento={profile.href === site.linkedin ? "clic_linkedin" : undefined}
                  datos={profile.href === site.linkedin ? { origen: "pie" } : undefined}
                >
                  {profile.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-6">
          <ExternalLink
            href={site.sr360Url}
            className="inline-flex min-h-12 items-center underline underline-offset-4"
          >
            San Rafael 360, un proyecto de Diestra
          </ExternalLink>
        </p>
        <p className="mt-2">
          <ExternalLink
            href={site.netopicsUrl}
            className="inline-flex min-h-12 items-center underline underline-offset-4"
          >
            NeTopics, el medio de Alejandro Alonso
          </ExternalLink>
        </p>
        <p className="mt-2">
          <Link
            href="/privacidad"
            className="inline-flex min-h-12 items-center underline underline-offset-4"
          >
            Privacidad
          </Link>
        </p>
        <p className="mt-8 text-sm">© 2026 Diestra</p>
      </div>
    </footer>
  );
}
