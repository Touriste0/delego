# Delego

SaaS « ton agent IA gère tes réseaux sociaux » : l'utilisateur branche son assistant IA (Claude, ChatGPT, Cursor…) sur ses comptes Instagram via un serveur MCP distant.

Stack : Next.js (App Router) + TypeScript, Supabase (région UE), Stripe, SDK MCP officiel, déploiement Vercel (Paris).

## Démarrer en local
1. `npm install`
2. Copier `.env.example` en `.env.local` et remplir les valeurs Supabase.
3. `npm run dev` puis ouvrir http://localhost:3000

## Commandes
- `npm test` : tests
- `npm run build` : compilation de production (vérifie aussi les types)
