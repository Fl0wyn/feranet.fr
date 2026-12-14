// Liens et informations personnelles affichés sur le site.

export const SOCIAL_LINKS = {
  // Le formulaire est le seul moyen de contact : toutes les enveloppes du site y mènent, l'adresse n'est affichée nulle part.
  email: "/#contact",
  linkedin: "https://www.linkedin.com/in/florian-feramus/",
  github: "https://github.com/Fl0wyn",
  portfolio: "/portfolio",
} as const;

export type SocialId = keyof typeof SOCIAL_LINKS;

export const SOCIAL_ORDER: SocialId[] = ["email", "linkedin", "github", "portfolio"];

/** Attributs pour ouvrir un lien externe dans un nouvel onglet (rien pour les liens internes et mailto). */
export const externalProps = (href: string) =>
  /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

export const REPO_URL = "https://github.com/Fl0wyn/feranet.fr";

// Espace client (ex-SAV) : application à part, dépôt Fl0wyn/client.feranet.fr.
// L'ancienne adresse sav.feranet.fr redirige ses pages ici et sert encore son API.
export const SAV_URL = "https://client.feranet.fr";

// Numéro SIRET affiché dans le pied de page (14 chiffres, sans espaces).
export const SIRET = "94007583100013";
/** « 940 075 831 00013 » : SIREN (3 × 3 chiffres) puis NIC (5 chiffres). */
export const formatSiret = (siret: string) => siret.replace(/^(\d{3})(\d{3})(\d{3})(\d{5})$/, "$1 $2 $3 $4");

// Photo de profil GitHub (CORS autorisé) : scène 3D de l'accueil, portfolio et CV.
export const PHOTO_URL = "https://avatars.githubusercontent.com/u/50771957?s=512&v=4";

/** Réalisations (section du portfolio, compteur et bouton de l'accueil) masquées pour le moment : repasser à true pour les réafficher. */
export const SHOW_PROJECTS = false;
