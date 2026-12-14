# ADR-005 Métriques de performance

**Statut** : accepté (14/12/2026)

**Décision.** Rendements journaliers calculés sur la valeur liquidative ; annualisation sur 252 jours ; taux sans risque fixé à 0 dans le prototype. Volatilité = écart type échantillon × √252. Sharpe = rendement annualisé / volatilité ; `null` si la volatilité est nulle ou l'historique insuffisant (jamais `NaN` ni `Infinity`).

**Limite documentée** dans la page méthodologie : taux sans risque nul.
