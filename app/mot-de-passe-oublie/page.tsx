import Link from "next/link";
import { requestPasswordReset } from "@/app/auth/actions";

// Page qui lit l'URL ou la session à chaque visite : pas de pré-rendu.
export const instant = false;

export default async function MotDePasseOublie({ searchParams }: PageProps<"/mot-de-passe-oublie">) {
  const { ok } = await searchParams;
  return (
    <main>
      <h1>Mot de passe oublié</h1>
      {ok ? (
        <p className="ok">Si un compte existe pour cet email, tu vas recevoir un lien pour choisir un nouveau mot de passe.</p>
      ) : (
        <form action={requestPasswordReset}>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <button type="submit">Recevoir un lien</button>
        </form>
      )}
      <p><Link href="/connexion">Retour à la connexion</Link></p>
    </main>
  );
}
