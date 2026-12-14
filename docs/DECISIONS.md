# Décisions d'étape et choix par défaut

Une ligne par décision : date, étape, décision, raison. Les dépendances ajoutées y sont justifiées (règle 2.11).

| Date | Étape | Décision | Raison |
|---|---|---|---|
| 14/12/2026 | V0 | Nom provisoire « Corbeille » | La corbeille était l'enceinte de cotation du palais Brongniart ; court et francophone. Modifiable dans `src/lib/brand.ts`. |
| 14/12/2026 | V0 | Next.js 16.5.1, React 19.3.1, Tailwind 4.3.3, TypeScript 5.9.3, pnpm 10.28.0, Node 22 | Dernières versions stables à l'exécution, épinglées sans `^`. |
| 14/12/2026 | V0 | Dépendance `zod` | Validation de l'environnement (`src/lib/env.ts`) puis de toutes les entrées serveur. |
| 14/12/2026 | V0 | Dépendance `vitest` | Tests unitaires (demandé par le plan). |
| 14/12/2026 | V0 | Dépendance `@playwright/test` 1.63.0 | Tests e2e et captures ; version alignée sur le navigateur préinstallé de l'environnement de développement. |
| 14/12/2026 | V0 | Dépendance `@axe-core/playwright` | Contrôle d'accessibilité dans les e2e (demandé par le plan). |
| 14/12/2026 | V0 | `typecheck` lance `next typegen` avant `tsc` | Next 16 génère les types de routes (`LayoutProps`) ; sans cela `tsc` échoue sur un dépôt neuf. |
| 14/12/2026 | V0 | `X-Robots-Tag` posé dès V0 via `next.config.ts`, `robots.txt` en `Disallow: /` | Règle 2.8 ; le middleware de B2 le reprendra. |
| 14/12/2026 | V0 | Captures : `pnpm screens [étape]` sur un serveur déjà lancé (`BASE_URL`, défaut `localhost:3000`) | Le plus simple ; pas de serveur caché dans le script. |
| 14/12/2026 | V0 | Documentation projet en français, code et commits en anglais | Règle 2.1 ; le propriétaire lit les documents. |
