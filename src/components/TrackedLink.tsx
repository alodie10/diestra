"use client";

import { track } from "@vercel/analytics";
import type { ComponentProps, MouseEvent } from "react";

type AnalyticsValue = string | number | boolean | null;

/** Como máximo 2 propiedades, con valores planos. */
export type AnalyticsDatos = Record<string, AnalyticsValue>;

type TrackedLinkProps = ComponentProps<"a"> & {
  evento: string;
  datos?: AnalyticsDatos;
};

export function TrackedLink({ evento, datos, onClick, ...props }: TrackedLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    track(evento, datos);
    onClick?.(event);
  }

  return <a {...props} onClick={handleClick} />;
}
