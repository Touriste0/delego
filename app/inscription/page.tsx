import Link from "next/link";
import { signUp } from "@/app/auth/actions";
import { Erreur } from "@/app/messages";

// Page qui lit l'URL ou la session à chaque visite : pas de pré-rendu.
export const instant = false;

export default async function Inscription({ searchParams }: PageProps<"/inscription">) {
  const { erreur, ok } = await searchParams;
  if (ok) {
    return (
      <main>
        <h1>Vérifie tes emails</h1>
        <p className="ok">Nous t&apos;avons envoyé un lien pour confirmer ton adresse.</p>
      </main>
    );
  }
  return (
    <main>
      <h1>Créer un compte</h1>
      <Erreur code={erreur} />
      <form action={signUp}>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Mot de passe (8 caractères minimum)
          <input name="password" type="password" autoComplete="new-password" minLength={8} required />
        </label>
        <button type="submit">Créer mon compte</button>
      </form>
      <p>Déjà inscrit ? <Link href="/connexion">Se connecter</Link></p>
    </main>
  );
}
