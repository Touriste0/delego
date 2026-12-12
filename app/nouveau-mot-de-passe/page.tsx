import { updatePassword } from "@/app/auth/actions";
import { Erreur } from "@/app/messages";

// Page qui lit l'URL ou la session à chaque visite : pas de pré-rendu.
export const instant = false;

export default async function NouveauMotDePasse({ searchParams }: PageProps<"/nouveau-mot-de-passe">) {
  const { erreur } = await searchParams;
  return (
    <main>
      <h1>Nouveau mot de passe</h1>
      <Erreur code={erreur} />
      <form action={updatePassword}>
        <label>Nouveau mot de passe (8 caractères minimum)
          <input name="password" type="password" autoComplete="new-password" minLength={8} required />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </main>
  );
}
