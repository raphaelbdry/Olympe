# ADR-001 Monolithe Next.js + Supabase

**Statut** : accepté (14/12/2026)

**Contexte.** Prototype privé, un développeur, offres gratuites uniquement.

**Décision.** Une seule application Next.js (App Router) qui sert les pages, les Server Actions et les jobs (scripts). Supabase fournit Postgres, Auth, Realtime et RLS. Aucun service séparé.

**Conséquences.** Un seul déploiement (Vercel), un seul dépôt, une seule CI. Les jobs longs tournent en scripts Node.

**Remise en cause si** des jobs deviennent trop longs pour l'hébergement, ou si la charge temps réel dépasse le plan gratuit.
