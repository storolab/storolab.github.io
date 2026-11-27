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
  title: 'Storo',
  /** Kurzer Untertitel für Startseite und Meta-Tags */
  tagline: 'Microsoft 365, KI und Erfahrungen aus dem IT-Betrieb.',
  description:
    'Storo schreibt über Microsoft 365, KI und den IT-Betrieb: Praxisberichte aus echten Projekten, was funktioniert hat und was nicht.',
  /** Öffentlich angezeigter Autorenname (bewusst kein Klarname) */
  author: 'Storo',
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
  {
    slug: 'm365',
    label: 'Microsoft 365',
    description: 'Exchange, SharePoint, Intune, Teams und der Betrieb eines Tenants.',
    color: 'blue',
    signal: 'square',
  },
  {
    slug: 'ki',
    label: 'KI',
    description: 'Copilot, Claude, ChatGPT und Automatisierung im Arbeitsalltag.',
    color: 'orange',
    signal: 'sine',
  },
  {
    slug: 'betrieb',
    label: 'Betrieb',
    description: 'Patching, Backups, Prozesse und was im IT-Betrieb wirklich zählt.',
    color: 'green',
    signal: 'saw',
  },
  {
    slug: 'notizen',
    label: 'Notizen',
    description: 'Kurze Learnings, Fehlersuchen und Fundstücke.',
    color: 'purple',
    signal: 'triangle',
  },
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
  subjectPrefix: '[Storo] ',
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
