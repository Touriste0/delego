import Link from "next/link";
import { signIn } from "@/app/auth/actions";
import { Erreur } from "@/app/messages";

// Page qui lit l'URL ou la session à chaque visite : pas de pré-rendu.
export const instant = false;

export default async function Connexion({ searchParams }: PageProps<"/connexion">) {
  const { erreur } = await searchParams;
  return (
    <main>
      <h1>Se connecter</h1>
      <Erreur code={erreur} />
      <form action={signIn}>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Mot de passe<input name="password" type="password" autoComplete="current-password" required /></label>
        <button type="submit">Se connecter</button>
      </form>
      <p><Link href="/mot-de-passe-oublie">Mot de passe oublié ?</Link></p>
      <p>Pas encore de compte ? <Link href="/inscription">Créer un compte</Link></p>
    </main>
  );
}
