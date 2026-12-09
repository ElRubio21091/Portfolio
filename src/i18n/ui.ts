// Textos del portfolio: un JSON por idioma (en.json, es.json, ca.json).
// Inglés es el idioma por defecto y su JSON define la estructura: si a es.json o
// ca.json le falta una clave, el editor (VS Code) marca el error en `ui` aquí abajo.
//
// Reglas para editar los JSON:
// - Las listas (habilidades, certificados...) van en el MISMO ORDEN en los tres
//   idiomas: las imágenes se asignan por posición en los componentes.
// - Los textos con <strong> o <br /> se pintan como HTML (set:html).
// - Hábito 5 (habits.empathy.phrases) → "kind": "received" (frase que me dijeron)
//   o "said" (frase que dije yo).
// - JSON no admite comentarios ni comas al final, y las comillas dobles dentro de
//   un texto se escriben \".

import en from './en.json';
import es from './es.json';
import ca from './ca.json';

export const languages = {
  en: 'EN',
  es: 'ES',
  ca: 'CA',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

// Datos de contacto (iguales en todos los idiomas).
export const contact = {
  email: '21raulyyo@gmail.com',
  github: 'https://github.com/ElRubio21091',
  githubLabel: 'github.com/ElRubio21091',
};

type Dictionary = typeof en;

export const ui: Record<Lang, Dictionary> = { en, es, ca };

/** Devuelve el idioma de la página actual (por defecto, inglés). */
export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale && currentLocale in languages ? (currentLocale as Lang) : defaultLang;
}

/** Devuelve los textos del idioma indicado. */
export function useTranslations(lang: Lang): Dictionary {
  return ui[lang];
}
