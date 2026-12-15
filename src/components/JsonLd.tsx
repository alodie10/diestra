import { site } from "@/config/site";

export function JsonLd() {
  const sameAs = [site.instagram, site.linkedin].filter((url) => url.length > 0);
  const data: {
    "@context": string;
    "@type": string;
    name: string;
    url: string;
    description: string;
    areaServed: string;
    telephone: string;
    email?: string;
    sameAs?: string[];
  } = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    description: site.description,
    areaServed: "AR",
    telephone: site.telephone,
  };

  if (site.showEmail) {
    data.email = site.email;
  }

  if (sameAs.length > 0) {
    data.sameAs = [...sameAs];
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
