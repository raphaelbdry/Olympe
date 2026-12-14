# Corbeille (nom provisoire)

Plateforme communautaire francophone pour investisseurs particuliers : forum, chat en direct, portefeuilles fictifs publics et classement ajusté du risque.

**Prototype privé, données de démonstration.** Aucun conseil en investissement, aucun argent réel.

## Démarrer

Prérequis : Node 22 (`.nvmrc`), pnpm 10 (`corepack enable`).

```bash
pnpm install
pnpm dev
```

Puis http://localhost:3000. Aucune variable d'environnement n'est requise en phase A (voir `.env.example`).

## Vérifier

```bash
pnpm lint && pnpm typecheck && pnpm test
pnpm test:e2e
```

## Documentation

- Plan complet : `docs/product/PLAN.md`
- Conventions des agents : `CLAUDE.md`
- Décisions : `docs/DECISIONS.md`, `docs/adr/`
- Captures par étape : `docs/screens/`
