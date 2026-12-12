import Link from "next/link";

export default function Accueil() {
  return (
    <main>
      <h1>Delego</h1>
      <p>Ton agent IA gère tes réseaux sociaux.</p>
      <p>
        <Link href="/inscription">Créer un compte</Link> · <Link href="/connexion">Se connecter</Link>
      </p>
    </main>
  );
}
