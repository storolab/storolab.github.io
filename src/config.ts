/**
 * Zentrale Konfiguration der Website.
 * Alles, was du regelmässig anpassen willst, steht hier.
 */

export type CategoryColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'gray';

/** Signalform des Kanals im Oszilloskop auf der Startseite */
export type SignalShape = 'square' | 'saw' | 'sine' | 'triangle' | 'pulse';

export interface Category {
  /** URL-Slug, wird im Frontmatter eines Beitrags als `category` verwendet */
  slug: string;
  label: string;
  description: string;
  /** Kanalfarbe (Startseite, Listen, Beiträge) */
  color: CategoryColor;
  /** Signalform im Oszilloskop */
  signal: SignalShape;
}

export const SITE = {
  title: 'storolab',
  /** Kurzer Untertitel für Startseite und Meta-Tags */
  tagline: 'Notizen, Projekte und Experimente.',
  description: 'Persönlicher Blog von storo – Notizen, Projekte und Experimente rund um Technik.',
  /** Öffentlich angezeigter Autorenname (bewusst kein Klarname) */
  author: 'storo',
  locale: 'de-CH',
  lang: 'de',
  /** Beiträge pro Seite in der Blog-Übersicht */
  postsPerPage: 9,
} as const;

export const SOCIAL = {
  github: 'https://github.com/storolab',
  // linkedin: 'https://www.linkedin.com/in/…',
  // mastodon: 'https://…',
} as const;

/**
 * Kategorien. Neue Kategorie = neuer Eintrag hier, danach im Beitrag `category: <slug>` setzen.
 */
export const CATEGORIES: readonly Category[] = [
  { slug: 'tech', label: 'Tech', description: 'Software, Cloud und alles mit Kabeln.', color: 'blue', signal: 'square' },
  { slug: 'projekte', label: 'Projekte', description: 'Eigene Projekte, Builds und Experimente.', color: 'green', signal: 'saw' },
  { slug: 'notizen', label: 'Notizen', description: 'Kurze Gedanken, Learnings und Fundstücke.', color: 'orange', signal: 'sine' },
] as const;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

export const NAV = [
  { href: '/blog/', label: 'Blog' },
  { href: '/kategorien/', label: 'Themen' },
  { href: '/ueber/', label: 'Über' },
  { href: '/kontakt/', label: 'Kontakt' },
] as const;

/**
 * Kontaktformular über Web3Forms (Gratis-Plan: 250 Nachrichten/Monat).
 * Access Key holen: https://web3forms.com → E-Mail eingeben → Key kommt per Mail.
 * Der Key ist öffentlich (steht im HTML) und darf hier stehen. Alternativ als
 * Repository-Variable PUBLIC_WEB3FORMS_KEY in GitHub hinterlegen.
 */
export const CONTACT = {
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY || '',
  subjectPrefix: '[storolab] ',
} as const;

/**
 * Optionale Statistik. Solange `provider` null ist, setzt die Seite keine Cookies
 * und es erscheint KEIN Cookie-Banner. Sobald ein Anbieter eingetragen wird,
 * erscheint automatisch das Consent-Banner und das Script lädt erst nach Zustimmung.
 */
export const ANALYTICS: { provider: null | 'plausible' | 'umami'; src: string; siteId: string } = {
  provider: null,
  src: '',
  siteId: '',
};

/**
 * Angaben für Impressum und Datenschutz. Bitte ausfüllen, bevor du die Seite breit teilst.
 * Leere Felder werden auf den Rechtsseiten als Platzhalter angezeigt.
 */
export const LEGAL = {
  name: '',
  street: '',
  zipCity: '',
  country: 'Schweiz',
  email: '',
  lastUpdated: '2026-11-25',
} as const;
