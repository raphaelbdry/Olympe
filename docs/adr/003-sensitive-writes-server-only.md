# ADR-003 Écritures sensibles hors client

**Statut** : accepté (14/12/2026)

**Décision.** Les tables `transactions`, `prices_eod`, `portfolio_snapshots`, `portfolio_metrics`, `user_badges` et `audit_log` ne sont écrites que par les jobs serveur (service role). Les clients n'ont qu'un droit de lecture, garanti par la RLS.

**Conséquences.** Un utilisateur ne peut pas fabriquer une performance. La clé service role ne vit que sous `scripts/` et n'est jamais importée par `src/app`.
