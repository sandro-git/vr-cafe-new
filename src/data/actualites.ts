/**
 * Bandeau « À la une » de la homepage (composant `src/components/Actualites.astro`).
 *
 * Pour ajouter / retirer une actu ou une offre : modifier ce tableau, puis redéployer.
 * - L'ordre compte : la première actu affichée est mise en avant (grande carte sur desktop).
 * - `debut` / `fin` (ISO, heure de Paris) sont optionnels : une actu n'apparaît qu'entre ces
 *   deux dates. Filtrage au build ET côté navigateur (la homepage est prérendue, donc une
 *   offre expirée disparaît même si personne n'a redéployé depuis).
 * - Si aucune actu n'est active, le bandeau entier est masqué.
 */
import { OFFRES_BON } from "../lib/bons-cadeaux";

export type Actualite = {
  id: string;
  /** Petite étiquette au-dessus du titre (« Offre », « Nouveau », « Événement »…) */
  badge: string;
  emoji: string;
  titre: string;
  texte: string;
  cta: { label: string; href: string };
  /** Mention courte affichée sous le texte, ex. « Jusqu'au 24 décembre » */
  mention?: string;
  /** Dégradé de la tuile emoji (classes Tailwind from-… to-…) */
  accent: string;
  debut?: string;
  fin?: string;
};

export const ACTUALITES: readonly Actualite[] = [
  {
    id: "noel-2026-bons-cadeaux",
    badge: "Spécial Noël",
    emoji: "🎁",
    titre: "Le cadeau de Noël qui sort de l'ordinaire",
    texte:
      "Une session VR à offrir, 30 min ou 1h, solo ou duo. Bon reçu par email tout de suite, valable 1 an.",
    mention: `Bons cadeaux dès ${Math.min(...OFFRES_BON.map((o) => o.prix))} €`,
    cta: { label: "Offrir un bon cadeau", href: "/cadeaux" },
    accent: "from-[var(--color-glow-pink)] to-[var(--color-brand-500)]",
    fin: "2026-12-25T00:00:00+01:00",
  },
  {
    id: "fin-annee-entreprises-2026",
    badge: "Entreprises",
    emoji: "🥂",
    titre: "Votre sortie d'équipe de fin d'année",
    texte:
      "Escape games collaboratifs et défis multijoueurs pour clôturer l'année en beauté.",
    mention: "Dès 18 €/personne",
    cta: { label: "Voir le team building", href: "/team-building" },
    accent: "from-[var(--color-glow-blue)] to-[var(--color-brand-500)]",
    fin: "2027-01-31T00:00:00+01:00",
  },
  {
    id: "anniversaires",
    badge: "Toute l'année",
    emoji: "🎂",
    titre: "Un anniversaire dont tout le monde va parler",
    texte:
      "Pour les enfants comme pour les grands : réservez votre anniversaire en réalité virtuelle.",
    cta: { label: "Découvrir la formule", href: "/anniversaire" },
    accent: "from-[var(--color-glow-cyan)] to-[var(--color-brand-500)]",
  },
];

/** Actus actives à une date donnée (par défaut : maintenant). */
export function actualitesActives(
  date: Date | number = Date.now(),
  liste: readonly Actualite[] = ACTUALITES,
): Actualite[] {
  const t = typeof date === "number" ? date : date.getTime();
  return liste.filter(
    (a) =>
      (!a.debut || t >= Date.parse(a.debut)) && (!a.fin || t < Date.parse(a.fin)),
  );
}
