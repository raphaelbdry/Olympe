# ADR-008 Repositories

**Statut** : accepté (14/12/2026)

**Décision.** Les pages ne connaissent que des interfaces de données (`src/server/repositories/*.ts`). Phase A : implémentations fictives lisant `src/mocks`. Phase B : implémentations Supabase avec la session de l'utilisateur et la RLS.

**Règle.** Une page validée visuellement ne change pas d'apparence lors du branchement (captures comparées).
