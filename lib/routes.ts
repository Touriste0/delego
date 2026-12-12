export const PRIVATE_PREFIXES = ["/tableau-de-bord", "/nouveau-mot-de-passe"];
export const GUEST_ONLY = ["/connexion", "/inscription"];

const matches = (path: string, prefix: string) => path === prefix || path.startsWith(prefix + "/");

// Où rediriger une requête selon que l'utilisateur est connecté ou non (null = laisser passer).
export function redirectFor(pathname: string, loggedIn: boolean): string | null {
  if (!loggedIn && PRIVATE_PREFIXES.some((p) => matches(pathname, p))) return "/connexion";
  if (loggedIn && GUEST_ONLY.some((p) => matches(pathname, p))) return "/tableau-de-bord";
  return null;
}

// N'accepte qu'un chemin interne, pour qu'un lien piégé ne renvoie pas vers un autre site.
export function safeNext(next: string | null | undefined, fallback = "/tableau-de-bord"): string {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : fallback;
}
