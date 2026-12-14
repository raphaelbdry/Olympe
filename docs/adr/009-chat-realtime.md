# ADR-009 Chat en direct

**Statut** : accepté (14/12/2026)

**Décision.** Temps réel par Supabase Realtime (abonnement aux insertions de `chat_messages`, une souscription par salon). Texte brut uniquement, pas de modification après envoi.

**Limites.** Plafond de connexions simultanées du plan gratuit (à vérifier sur la page de tarifs officielle) ; un salon peu fréquenté paraît vide, d'où 3 salons au départ.
