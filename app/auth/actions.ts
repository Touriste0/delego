"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const field = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

async function origin() {
  const h = await headers();
  return h.get("origin") ?? `https://${h.get("host")}`;
}

export async function signUp(form: FormData) {
  const email = field(form, "email");
  const password = String(form.get("password") ?? "");
  if (!email || password.length < 8) redirect("/inscription?erreur=champs");

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${await origin()}/auth/confirm?next=/tableau-de-bord` },
  });
  if (error) redirect(`/inscription?erreur=${error.code === "weak_password" ? "faible" : "inscription"}`);
  redirect("/inscription?ok=1");
}

export async function signIn(form: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: field(form, "email"),
    password: String(form.get("password") ?? ""),
  });
  if (error) redirect(`/connexion?erreur=${error.code === "email_not_confirmed" ? "non-confirme" : "identifiants"}`);
  redirect("/tableau-de-bord");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/connexion");
}

export async function requestPasswordReset(form: FormData) {
  const supabase = await createClient();
  // On affiche toujours le même message, pour ne pas révéler si un email a un compte.
  await supabase.auth.resetPasswordForEmail(field(form, "email"), {
    redirectTo: `${await origin()}/auth/confirm?next=/nouveau-mot-de-passe`,
  });
  redirect("/mot-de-passe-oublie?ok=1");
}

export async function updatePassword(form: FormData) {
  const password = String(form.get("password") ?? "");
  if (password.length < 8) redirect("/nouveau-mot-de-passe?erreur=champs");
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(`/nouveau-mot-de-passe?erreur=${error.code === "weak_password" ? "faible" : "echec"}`);
  redirect("/tableau-de-bord?ok=mot-de-passe");
}
