const MESSAGES: Record<string, string> = {
  champs: "Renseigne un email et un mot de passe d'au moins 8 caractères.",
  faible: "Ce mot de passe est trop faible. Choisis-en un plus long ou plus varié.",
  inscription: "L'inscription a échoué. Réessaie dans un instant.",
  identifiants: "Email ou mot de passe incorrect.",
  "non-confirme": "Confirme d'abord ton email grâce au lien que nous t'avons envoyé.",
  lien: "Ce lien est invalide ou a expiré. Recommence l'opération.",
  echec: "La modification a échoué. Réessaie dans un instant.",
};

// Affiche un message d'erreur connu à partir du code passé dans l'URL (jamais le texte brut).
export function Erreur({ code }: { code?: string | string[] }) {
  const text = typeof code === "string" ? MESSAGES[code] : undefined;
  return text ? <p role="alert" className="erreur">{text}</p> : null;
}
