import { redirect } from "next/navigation";
import { signOut } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";

// Page qui lit l'URL ou la session à chaque visite : pas de pré-rendu.
export const instant = false;

export default async function TableauDeBord({ searchParams }: PageProps<"/tableau-de-bord">) {
  const supabase = await createClient();
  // Deuxième vérification côté page : on ne compte pas uniquement sur le proxy.
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/connexion");
  const { ok } = await searchParams;

  return (
    <main>
      <h1>Tableau de bord</h1>
      {ok === "mot-de-passe" && <p className="ok">Ton mot de passe a été modifié.</p>}
      <p>Connecté en tant que {String(data.claims.email ?? "")}.</p>
      <p>Bientôt ici : tes comptes Instagram, tes publications et tes automatisations.</p>
      <form action={signOut}>
        <button type="submit">Se déconnecter</button>
      </form>
    </main>
  );
}
