# ADR-002 Domaine pur

**Statut** : accepté (14/12/2026)

**Décision.** `src/domain` contient toute la logique financière et métier (argent, calendrier, prix simulés, portefeuille, métriques, classement, score de tendance, badges). Il n'importe ni Next, ni React, ni Supabase : il reçoit des données et renvoie des résultats.

**Conséquences.** Testable en Vitest sans base ni navigateur ; couverture cible ≥ 90 % (≥ 95 % pour `portfolio`). Une règle ESLint `no-restricted-imports` l'imposera (B3).
