# CLAUDE.md : conventions pour les agents

@AGENTS.md

Plan de référence : `docs/product/PLAN.md`. Avant toute étape, le relire.

## Commandes

| Commande | Rôle |
|---|---|
| `pnpm dev` | serveur de développement (http://localhost:3000) |
| `pnpm build` / `pnpm start` | build et serveur de production |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | types de routes Next + `tsc --noEmit` |
| `pnpm test` | Vitest (`src/**/*.test.ts`) |
| `pnpm test:e2e` | Playwright (build + start sur le port 3100) |
| `pnpm screens Vn` | captures 375 / 768 / 1280 px dans `docs/screens/Vn/` (serveur déjà lancé) |

Une étape est terminée quand lint, typecheck et tests concernés passent en local et en CI.

## Règles de travail (plan, section 0)

1. Le propriétaire a toujours le dernier mot. Toute instruction en cours de route prévaut sur le plan : l'appliquer, la consigner dans `docs/PLAN-CHANGELOG.md`, mettre à jour `docs/product/PLAN.md` si elle est durable.
2. Les règles ci-dessous sont des valeurs par défaut. Si le propriétaire demande d'en changer une : signaler le risque en une phrase, puis exécuter. Exception : faille de sécurité réelle ou contenu illégal, proposer alors une alternative qui atteint le même but.
3. Ambiguïté : choisir l'option la plus simple, la noter dans `docs/DECISIONS.md`, continuer.
4. Phase A : s'arrêter à la fin de chaque étape et attendre « validé » (ou « passe à la suite »). Validé → commit, tag `vN-valide`, étape suivante. Corrections : 2 tours maximum, au troisième trancher.
5. Rapport de fin d'étape : 5 lignes maximum, liste des captures, checklist « À valider ».
6. Jamais de fausse donnée présentée comme réelle : tout ce qui est fictif est marqué « démonstration ».

## Règles par défaut (plan, section 2)

1. Interface en français ; code, noms de tables, commits en anglais.
2. TypeScript `strict` + `noUncheckedIndexedAccess` ; pas de `any` sans commentaire.
3. Argent, prix, quantités : `decimal.js` dans le code, `numeric` en base, jamais `number`. Les métriques statistiques utilisent `number`.
4. Dates en UTC en base, affichées en `Europe/Paris`.
5. Sécurité : RLS sur toutes les tables ; jamais de clé `service_role` côté client ; Zod côté serveur sur toute entrée ; markdown sans HTML brut, assaini.
6. Bandeau « Données de démonstration » hors production ; « Portefeuilles fictifs. Aucun conseil en investissement. » sur portefeuilles, classement, chat.
7. Pas de mécaniques d'incitation répétée (séries, push, sons, animations de récompense, badges de fréquence). Sur demande : interrupteur dans `src/config/features.ts`, désactivé par défaut.
8. Site privé : invitation, `X-Robots-Tag: noindex`, `robots.txt` en `Disallow: /`.
9. Accessibilité WCAG 2.1 AA : contrastes, clavier, libellés, `prefers-reduced-motion`.
10. Offres gratuites uniquement.
11. Toute dépendance ajoutée est justifiée en une ligne dans `docs/DECISIONS.md`.
12. Nom du produit uniquement dans `src/lib/brand.ts`.

## Code

- Une règle financière vit dans `src/domain` avec ses tests. `src/domain` n'importe ni Next, ni React, ni Supabase.
- Les pages lisent via `src/server/repositories/*` (fictif en phase A, Supabase en phase B) et ne changent pas d'apparence au branchement.
- Ne jamais modifier une migration déjà appliquée : en ajouter une.
- Versions épinglées (pas de `^`). Next.js 16 : lire `node_modules/next/dist/docs/` avant d'utiliser une API.

## Arborescence

```
docs/        DECISIONS.md, PLAN-CHANGELOG.md, adr/, design/, product/ (plan), screens/
scripts/     jobs, seed, captures
src/app/     routes
src/components/{ui,layout,forum,chat,portfolio,charts}/
src/domain/  logique pure et testée
src/server/  clients Supabase, repositories, actions
src/mocks/   données fictives typées (phase A)
src/config/  features.ts
src/lib/     brand, env, format, markdown, validation
tests/e2e/   Playwright
```
