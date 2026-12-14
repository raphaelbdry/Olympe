# ADR-007 Transactions SQL dans les jobs

**Statut** : accepté (14/12/2026)

**Décision.** Les jobs utilisent la bibliothèque `postgres` avec `DATABASE_URL`, car supabase-js ne gère pas les transactions multi-instructions. Chaque portefeuille est traité sous `pg_advisory_xact_lock`.

**Conséquences.** Deux exécutions concurrentes sur un même portefeuille sont sérialisées ; un ordre ne peut pas être exécuté deux fois.
