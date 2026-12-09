import type { Config } from "@netlify/edge-functions";

// 301 des URLs en « .html » vers l'URL propre : /index.html → /, /anniversaire.html → /anniversaire.
// Avec build.format "file", Netlify sert aussi chaque page sous son nom de fichier,
// ce qui crée des doublons indexés (Search Console : /index.html).
// Une edge function plutôt qu'une règle netlify.toml : les redirections Netlify
// n'acceptent pas de motif « *.html » au milieu d'un chemin.
export default function handler(req: Request) {
  const url = new URL(req.url);
  url.pathname = url.pathname
    .replace(/(^|\/)index\.html$/, "$1")
    .replace(/\.html$/, "") || "/";
  // La requête et l'ancre sont conservées (attribution rwg_token, UTM…)
  return Response.redirect(url.toString(), 301);
}

export const config: Config = {
  // Ne s'exécute que sur les chemins en .html (pas de coût sur les autres requêtes)
  pattern: "^/(?!\\.well-known/).*\\.html$",
};
