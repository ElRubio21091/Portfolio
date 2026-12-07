# Estado del portfolio

_Última actualización: 2026-12-07_

## Stack
- **Astro 7** (`astro ^7.3.5`), sin integraciones. `astro.config.mjs` solo configura i18n.
- Node `>=22.12.0`. Scripts: `dev`, `build`, `preview`.
- Servidor de desarrollo: `astro dev --background` (ver `CLAUDE.md`).
- Sitio de una sola página, tema oscuro estilo editor de código.
- **Tres idiomas** con el i18n de Astro: inglés en `/` (por defecto), español en `/es/`, catalán en `/ca/` (`prefixDefaultLocale: false`).

## Estructura
| Archivo | Contenido |
|---|---|
| `src/i18n/ui.ts` | **Todos los textos** en en/es/ca + `getLang()` y `useTranslations()`. Las listas van en el mismo orden en los 3 idiomas (las imágenes se asignan por posición). |
| `src/layouts/Layout.astro` | `<head>` (lang, description y `hreflang` según idioma), fuentes, variables CSS globales, nav fija con **selector EN · ES · CA**, footer. |
| `src/components/Home.astro` | Contenido de la página: Hero (foto + fondo de código en inglés), **Sobre mí**, **Currículum** y el resto de componentes. |
| `src/pages/index.astro`, `es/index.astro`, `ca/index.astro` | Solo montan `<Home />`; el idioma sale de `Astro.currentLocale`. |
| `src/components/Habilidades.astro` | Habilidades técnicas (JavaScript, HTML, C#, Idiomas) y personales (4 tarjetas). |
| `src/components/Paradigma.astro` | Pirámide de principios personales en 3 niveles (cima / crecimiento / cimientos). |
| `src/components/Habitos.astro` | Sección **7 Hábitos** (tarea 7HHEP, Covey): 01 Sé proactivo (ejemplo personal), 02 Empieza con un fin en mente (misión en caja tipo editor `mission.md` + botón a `/mision.pdf`), 03 Primero lo primero (rocas / piedras / arena en 3 tarjetas con textura CSS), 04 Ganar-ganar (insignias "Yo gano + Tú ganas" + historia), 05 Entender primero (frases empáticas como chat: `kind: 'received'` a la izquierda / `'said'` a la derecha), 06 Sinergia ("1 + 1 = 3" + historia), 07 Afila la sierra (equilibrio personal: 4 tarjetas física / social-emocional / mental / espiritual). **Textos aún en lorem ipsum** (`habits` en `ui.ts`). |
| `src/components/ProyectoPersonal.astro` | Tarjeta del proyecto personal: **Gestor Multimedia RRM** (app Android en Flutter/Dart/Kotlin/SQLite), botón "Ver en GitHub" → https://github.com/ElRubio21091/GestorMultimediaRRM. Sin imagen: muestra una **caja "RRM"** hecha con CSS (campo `imagen: ''`; al poner una ruta se usa la imagen). |
| `src/components/Certificados.astro` | Rejilla con 7 certificados (ClauTIC 2019–2025 y Lectura en Voz Alta 2017). |

Orden de secciones en la página: Inicio → Sobre mí → Currículum → Habilidades → Paradigma → 7 Hábitos → Proyecto → Certificados.

## Recursos en `public/`
- `foto.jpg` ✅
- `habilidades/` ✅ (8 imágenes, todas las referenciadas existen)
- `certificados/` ✅ (7 imágenes, todas las referenciadas existen)
- `favicon.svg`, `favicon.ico` ✅

## Requisitos acordados
- **Idiomas: inglés (por defecto), español y catalán.** Todo texto nuevo debe añadirse en los tres en `src/i18n/ui.ts`.

## Pendientes detectados
- [ ] **7 Hábitos:** el usuario debe escribir sus textos de los 7 hábitos (proactividad, misión, rocas/piedras/arena, ganar-ganar, frases empáticas, sinergia, equilibrio en 4 dimensiones) en en/es/ca en `ui.ts` → `habits` (ahora `LOREM`, `LOREM_SHORT`, `LOREM_PHRASES`).
- [ ] **Falta `public/mision.pdf`** (PDF de la declaración de misión; también hay que entregarlo en la tarea junto al enlace del portfolio).
- [ ] El portfolio aún no está publicado en internet (la tarea pide el enlace).
- [x] ~~Traducción en / es / ca~~ → implementada y **probada** en el navegador (las 3 páginas dan 200, `lang` correcto, selector marca el idioma actual, sin errores en consola). Falta que el usuario **revise las traducciones** al inglés y catalán.
- [x] ~~"Diseño de Aplicaciones Web"~~ → corregido a **Desarrollo de Aplicaciones Web (DAW)** en los 3 idiomas.
- [ ] CV: un único `cv-europass.pdf` para los 3 idiomas; si hay versiones por idioma, enlazar la que toque.
- [ ] Ids de sección (`#sobre-mi`, `#habilidades`…) siguen en español en los 3 idiomas (no afecta al usuario).
- [ ] **Falta `public/cv-europass.pdf`** — los botones de Currículum apuntan a él.
- [x] ~~Proyecto personal con datos de ejemplo~~ → ahora Gestor Multimedia RRM.
- [ ] Portada real del proyecto (por ahora caja "RRM" en CSS; el usuario la pensará).
- [ ] Imágenes duplicadas sueltas en la raíz de `public/` (`javascript.jpg`, `html.png`, `idiomas.png`, `inteligente.png`, `motivacion.png`) que no se usan — posibles restos a limpiar.
- [ ] `public/desktop.ini` (archivo de Windows) se publicaría con el sitio.
- [x] ~~`package.json` se llamaba `helpless-hubble`~~ → ahora `raul-portfolio`.
- [ ] Sin enlaces de contacto (email, GitHub, LinkedIn).
- [x] ~~Cambios sin commitear~~ → commit local "Traducción en/es/ca, proyecto RRM y docs de estado" (**sin push**).

## Historial (git)
- `8254fc8` Initial commit from Astro
- `5e57f6c` Primera versión del portfolio
- `0455055` Placeholder certificates & projects
- `d5a2b72` Changes on layout
- `1abcce0` Added images
- `46a6936` Traducción en/es/ca, proyecto RRM y docs de estado — push hecho por el usuario
- `88fd311` Añadir sección 7 Hábitos: proactividad, misión y prioridades
- `5ea52d2` Añadir hábitos 4-7: ganar-ganar, empatía, sinergia y equilibrio personal
- _(siguiente)_ Actualizar docs de estado — estos 3 últimos pendientes de push (lo hace el usuario)

## Cómo encender y probar
1. `npm install` (solo la primera vez o si cambia `package.json`).
2. `npx astro dev --background` → http://localhost:4321 (`/`, `/es/`, `/ca/`). Se recarga solo al guardar; si no aparece un cambio de CSS, reiniciar con `npx astro dev stop` y volver a arrancar.
3. `npx astro dev status` / `npx astro dev logs` para ver estado y registros; `npx astro dev stop` para pararlo.
4. Antes de publicar: `npm run build` (genera `dist/`) y `npm run preview` para ver la versión final.
