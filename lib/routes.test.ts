import { describe, expect, it } from "vitest";
import { redirectFor, safeNext } from "./routes";

describe("redirectFor", () => {
  it("renvoie un visiteur non connecté vers la connexion depuis une page privée", () => {
    expect(redirectFor("/tableau-de-bord", false)).toBe("/connexion");
    expect(redirectFor("/tableau-de-bord/comptes", false)).toBe("/connexion");
    expect(redirectFor("/nouveau-mot-de-passe", false)).toBe("/connexion");
  });
  it("laisse passer les pages publiques", () => {
    expect(redirectFor("/", false)).toBeNull();
    expect(redirectFor("/connexion", false)).toBeNull();
    expect(redirectFor("/tableau-de-bordx", false)).toBeNull();
  });
  it("renvoie un utilisateur connecté vers son tableau de bord depuis connexion/inscription", () => {
    expect(redirectFor("/connexion", true)).toBe("/tableau-de-bord");
    expect(redirectFor("/inscription", true)).toBe("/tableau-de-bord");
    expect(redirectFor("/tableau-de-bord", true)).toBeNull();
  });
});

describe("safeNext", () => {
  it("garde un chemin interne", () => expect(safeNext("/nouveau-mot-de-passe")).toBe("/nouveau-mot-de-passe"));
  it("refuse les redirections vers un autre site", () => {
    expect(safeNext("https://evil.example")).toBe("/tableau-de-bord");
    expect(safeNext("//evil.example")).toBe("/tableau-de-bord");
    expect(safeNext("/\\evil.example")).toBe("/tableau-de-bord");
    expect(safeNext(null)).toBe("/tableau-de-bord");
  });
});
