# ADR-006 Fournisseur de prix abstrait

**Statut** : accepté (14/12/2026)

**Décision.** Toute lecture de cours passe par l'interface `PriceProvider` (`getLatestClose`, `getCloseOn`, `getSeries`). Seule l'implémentation `DbPriceProvider` est livrée : elle lit `prices_eod`, alimentée par des cours **simulés**.

**Conséquences.** Brancher un jour un fournisseur sous licence ne touchera que `src/providers/prices`.
