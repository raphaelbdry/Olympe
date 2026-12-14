# ADR-004 Exécution des ordres au cours de clôture du jour de bourse suivant

**Statut** : accepté (14/12/2026)

**Décision.** Un ordre passé le jour D (dernier cours connu) est exécuté au cours de clôture du jour de bourse suivant (`nextTradingDay`).

**Pourquoi.** Empêche le biais de connaissance préalable : on ne peut pas acheter à un cours déjà vu.

**Limites connues.** Pas d'intraday, pas de modélisation de la liquidité ni de l'impact de marché.
