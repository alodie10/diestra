# Diestra

Sitio de Diestra, agencia digital de IA. Dominio previsto: [diestra.ar](https://diestra.ar).

## Correr en local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Para ver el resultado de producción en local:

```bash
npm run start
```

## Dónde cambiar datos

Precios, textos de cada servicio, combos y la franja de San Rafael 360: `src/config/plans.ts`.

WhatsApp, correo, redes, enlace de Rafi y las opciones del sitio: `src/config/site.ts`.

- `showPrices`: en `true` se ven los precios. En `false`, todos los precios se muestran como "Consultanos".
- `showEmail`: en `false` el pie no muestra el correo. Pasalo a `true` cuando la casilla `hola@diestra.ar` funcione.
- `indexable`: en `false`, `robots.txt` bloquea todo el sitio y las páginas llevan `noindex`. Pasalo a `true` recién cuando Diego decida lanzar.
- `instagram` y `linkedin`: si están vacíos, no se muestran.
- `rafiUrl`: si está vacío, el botón "Probar a Rafi" usa `sr360Url`.

## Cómo completar los [COMPLETAR]

- **Foto de Diego.** Guardá la imagen como `public/diego.jpg`. Mientras ese archivo no exista, la sección "Quién está detrás" muestra el texto `[COMPLETAR: foto de Diego]`. Después de agregarla, volvé a generar el sitio.
- **Enlace directo a Rafi.** Completá `rafiUrl` en `src/config/site.ts`.
- **Instagram y LinkedIn.** Completá `instagram` y `linkedin` en `src/config/site.ts`. Si quedan vacíos, no aparecen en el pie.
- **Logo.** Hoy el encabezado escribe "diestra" en Sora. El archivo `public/logo.svg` está listo para reemplazarlo. Cuando haya logo definitivo, sustituí ese archivo y actualizá el wordmark en `src/components/Header.tsx`.
- **Correo visible.** Cuando `hola@diestra.ar` funcione, pasá `showEmail` a `true`.

## Color de los botones

La paleta usa terracota `#C8553D`. Con texto blanco ese color mide 4,35:1 y no llega a WCAG AA (4,5:1). Los botones usan `#C04E36`, el mismo tono un poco más oscuro, con contraste de aproximadamente 4,79:1. El terracota original queda en detalles decorativos.

## Publicar en Vercel

1. Entrar a vercel.com con la cuenta de Diego y elegir el equipo "alodie10's projects".
2. Add New… → Project → Import Git Repository → elegir alodie10/diestra (si no aparece, ajustar el acceso de la app de Vercel en GitHub para incluir ese repositorio).
3. Framework Preset: Next.js. Dejar el resto por defecto. Deploy.
4. Revisar el sitio en la dirección provisoria &lt;proyecto&gt;.vercel.app.
5. Cada push a main genera una nueva versión de producción; los push a otras ramas generan vistas previas.
