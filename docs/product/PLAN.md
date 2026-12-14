# Plateforme communautaire finance (retail France) : plan complet de construction pour Claude Code

**Version 1.0, 14 décembre 2026. Document de départ, pas un contrat : tout ce qui est écrit ici peut être changé plus tard par le propriétaire.**

**Objectif.** Construire, depuis une page blanche et par étapes validées une à une, une plateforme francophone où des investisseurs particuliers : (1) discutent sur un forum de type Reddit organisé par catégories et par valeur ; (2) discutent en direct dans un chat général et des salons ; (3) gèrent des **portefeuilles fictifs publics** (transactions, thèses et performance visibles de tous) ; (4) sont classés selon une méthode transparente avec des paliers (Bronze, Argent, Or, Platine, Diamant) et des badges.

**Phase actuelle.** Prototype privé avec **données de démonstration**. La phase A construit tout le visuel avec des données fictives. La phase B branche le back-end réel, une page à la fois.

---

## 0. Comment Claude Code doit utiliser ce document

1. **Le propriétaire a toujours le dernier mot.** Toute instruction donnée en cours de route prévaut sur ce fichier. Claude Code l'applique, consigne le changement dans `docs/PLAN-CHANGELOG.md` (date, ce qui change, pourquoi) et met à jour ce fichier si la décision est durable.
2. **Les règles de la section 2 sont des valeurs par défaut, pas des blocages.** Si le propriétaire demande d'en changer une, Claude Code signale en **une phrase** le risque éventuel (légal, sécurité, réputation), puis exécute. Il n'ajoute pas de refus ni de condition. Il ne s'écarte de cette règle que si la demande crée une faille de sécurité réelle ou un contenu illégal : il propose alors une alternative qui atteint le même but.
3. **Ambiguïté.** Claude Code choisit l'option la plus simple, la note dans `docs/DECISIONS.md`, et continue. Il ne pose pas de question bloquante, sauf à la fin d'une étape pour la validation.
4. **Validation par étape (phase A).** À la fin de chaque étape, Claude Code s'arrête et attend « validé » ou une liste de modifications. Si le propriétaire écrit « passe à la suite » ou équivalent, la validation est acquise.
5. **Rapport de fin d'étape** : 5 lignes maximum (ce qui est fait, ce qui est fictif, ce qui reste), liste des captures, checklist « À valider ». Pas de longs récits.
6. **Honnêteté du produit.** Jamais de fausse donnée présentée comme réelle : les profils, cours, performances et messages fictifs sont toujours signalés « démonstration ».

## 1. Périmètre

**Inclus**
- Forum : catégories, fils, commentaires hiérarchisés, votes, signalements, mentions de valeurs (`$SYMBOLE`).
- **Chat en direct** : salon Général et salons par thème et par valeur, messages en temps réel, réactions limitées, modération.
- Pages par valeur : cours simulés, graphiques, fils et salon liés.
- Portefeuilles fictifs publics : création, ordres (achat, vente, vente à découvert, rachat), journal de thèses, positions, performance, comparaison à un indice.
- Classement ajusté du risque, paliers, badges, page de méthodologie.
- Comptes sur invitation, profils, suivis, modération minimale, pages légales provisoires.
- Jobs de simulation (avancer d'un jour de bourse).
- Déploiement privé de test.

**Exclu pour l'instant (ajoutable plus tard sur demande)**
- Données de marché réelles ou en direct (licences non résolues) : les cours sont simulés.
- Intelligence artificielle (synthèses, assistant, modération assistée).
- Argent réel, courtage, connexion à un courtier.
- Sociétés de gestion, agrégation de fonds, réseau de gérants.
- Application mobile native, paiements et abonnements, analytics tiers, international.

## 2. Règles par défaut (modifiables sur demande du propriétaire)

1. Interface en français ; code, noms de tables et messages de commit en anglais.
2. TypeScript `strict: true` et `noUncheckedIndexedAccess: true` ; pas de `any` sans commentaire.
3. Argent, prix, quantités : `decimal.js` dans le code, `numeric` dans Postgres, jamais de `number`. Les métriques statistiques utilisent des `number`.
4. Dates en UTC en base, affichées en `Europe/Paris`.
5. Sécurité : RLS sur toutes les tables ; aucune clé `service_role` côté client ; validation Zod côté serveur de toute entrée ; markdown rendu sans HTML brut et assaini.
6. Bandeau permanent « Données de démonstration » hors production ; mention « Portefeuilles fictifs. Aucun conseil en investissement. » sur les pages de portefeuille, de classement et de chat.
7. **Pas de mécaniques d'incitation répétée par défaut** : pas de séries de connexions, de notifications push, de sons, d'animations de récompense, de badges liés à la fréquence de connexion ou de transaction. Raison : l'AMF a publié une expérience montrant que la gamification augmente la prise de risque, et l'ESMA surveille ces pratiques. Le propriétaire peut demander de les ajouter ; Claude Code signale alors le risque en une phrase et les implémente derrière un interrupteur de configuration (`src/config/features.ts`), désactivé par défaut.
8. Site privé : inscription sur invitation, `X-Robots-Tag: noindex`, `robots.txt` en `Disallow: /`. Un avis juridique est conseillé avant toute ouverture publique (règlement sur les abus de marché, statut de la plateforme).
9. Accessibilité visée WCAG 2.1 AA : contrastes, clavier, libellés, `prefers-reduced-motion`.
10. Coûts : offres gratuites uniquement. Le plan gratuit de Supabase met les projets en pause après une semaine d'inactivité.
11. Une dépendance ajoutée est justifiée en une ligne dans `docs/DECISIONS.md`.
12. Une étape est terminée quand lint, typecheck et tests concernés passent en local et en CI.
13. Nom du produit dans un seul fichier (`src/lib/brand.ts`) pour pouvoir le changer partout en une fois.

## 3. Stack et architecture

**Stack.** Next.js (App Router, dernière version stable au moment de l'exécution, versions épinglées), React, TypeScript strict, Tailwind CSS, shadcn/ui, Recharts, Zod, decimal.js, react-markdown + rehype-sanitize, Vitest, fast-check, Playwright (avec axe-core), Supabase (Postgres, Auth, Realtime, RLS ; CLI et Docker en local), pgTAP, GitHub Actions, Vercel (staging).

**Architecture.** Une seule application Next.js. Les pages lisent les données via des interfaces (`repositories`). En phase A, ces interfaces sont implémentées avec des fichiers fictifs ; en phase B, avec Supabase, avec la session de l'utilisateur et la RLS. Les écritures passent par des Server Actions. La logique financière est isolée dans `src/domain` (TypeScript pur, très testé). Les écritures sensibles (exécution d'ordres, snapshots, classement) passent par des jobs serveur.

**Décisions d'architecture (à écrire en une page chacune dans `docs/adr/`)**

- **ADR-001 Monolithe Next.js + Supabase.** Une seule application, pas de service séparé. Critère de remise en cause : jobs trop longs ou charge du temps réel supérieure au plan gratuit.
- **ADR-002 Domaine pur.** `src/domain` n'importe ni Next, ni React, ni Supabase. Il reçoit des données et renvoie des résultats.
- **ADR-003 Écritures sensibles hors client.** Les tables `transactions`, `prices_eod`, `portfolio_snapshots`, `portfolio_metrics`, `user_badges`, `audit_log` ne sont modifiables que par les jobs (service role). Les clients n'ont que des droits de lecture dessus.
- **ADR-004 Règle d'exécution des ordres.** Un ordre passé le jour D (dernier cours connu) est exécuté au **cours de clôture du jour de bourse suivant**. Cela évite le biais de connaissance préalable (acheter à un cours déjà vu). Limite connue : pas de gestion intraday ni de liquidité.
- **ADR-005 Métriques.** Rendements journaliers sur valeur liquidative, annualisation sur 252 jours, taux sans risque à 0 dans le prototype (limite documentée dans la méthodologie).
- **ADR-006 Fournisseur de prix abstrait.** Interface `PriceProvider`. Seule l'implémentation `DbPriceProvider` (lit `prices_eod`, alimentée par des données simulées) est livrée.
- **ADR-007 Transactions SQL.** Les jobs utilisent la bibliothèque `postgres` avec `DATABASE_URL` (supabase-js ne gère pas les transactions multi-instructions) et un verrou `pg_advisory_xact_lock` par portefeuille.
- **ADR-008 Repositories.** Les pages ne connaissent que des interfaces de données ; fictives en phase A, Supabase en phase B ; une page validée visuellement ne doit pas changer d'apparence lors du branchement.
- **ADR-009 Chat.** Temps réel par Supabase Realtime (abonnement aux insertions de `chat_messages`), texte brut uniquement, pas de modification après envoi.

### Arborescence cible

```
/
├─ CLAUDE.md                     conventions pour les agents (voir V0)
├─ README.md
├─ docs/
│  ├─ DECISIONS.md              décisions d'étape et choix par défaut
│  ├─ PLAN-CHANGELOG.md         changements du plan demandés par le propriétaire
│  ├─ adr/                       décisions d'architecture
│  ├─ design/DESIGN.md           principes visuels, jetons, captures
│  ├─ product/                   note de cadrage, méthodologie du classement
│  └─ screens/                   captures Playwright par page et par taille
├─ supabase/
│  ├─ config.toml
│  ├─ migrations/                SQL versionné (source de vérité du schéma)
│  ├─ tests/                     pgTAP (RLS, triggers, contraintes)
│  └─ seed.sql                   catégories et rôles minimaux uniquement
├─ scripts/                      jobs et seed démo (service role / DATABASE_URL)
├─ src/
│  ├─ app/                       routes (voir « Carte des routes »)
│  ├─ components/{ui,layout,forum,chat,portfolio,charts}/
│  ├─ domain/                    money, calendar, prices, portfolio, metrics, ranking, forum, badges
│  ├─ providers/prices/          PriceProvider + DbPriceProvider
│  ├─ server/                    clients Supabase, repositories, actions (Server Actions)
│  ├─ mocks/                     données fictives typées (phase A)
│  ├─ config/features.ts         interrupteurs de fonctionnalités
│  ├─ lib/                       markdown, validation, format (fr-FR), env, brand
│  └─ styles/
└─ tests/e2e/                    Playwright
```


---

## 4. PHASE A : le site, visuellement, avec données fictives

**Règle de travail de la phase A**
1. On part d'un dépôt vide. Un bloc ou une page à la fois.
2. Chaque étape produit du **visible** et navigable.
3. Fin d'étape : lancer le site, produire des captures dans `docs/screens/Vn/` à 375, 768 et 1280 px (`pnpm screens`), publier le rapport de fin d'étape, **s'arrêter et attendre**.
4. Réponse « validé » → commit, tag `vN-valide`, étape suivante. Sinon, corrections (2 tours maximum ; au troisième, trancher et avancer).
5. Aucun back-end. Données : fichiers typés dans `src/mocks/` (40 valeurs de la bourse de Paris sans ISIN, 12 profils de démonstration, 25 fils, 100 commentaires, 12 portefeuilles avec historique, 300 messages de chat, séries de cours générées par un générateur déterministe à graine), lus via les interfaces `src/server/repositories/*.ts`.

### V0 Page blanche et outillage

- Dépôt Git, Next.js (App Router, TypeScript, Tailwind, ESLint), pnpm, `.nvmrc`, versions épinglées, `packageManager`.
- `tsconfig` strict ; scripts `dev`, `build`, `lint`, `typecheck`, `test`, `test:e2e`, `screens`.
- Vitest et Playwright avec un test témoin chacun ; CI GitHub Actions (lint, typecheck, vitest).
- `.env.example` et `src/lib/env.ts` (validation Zod ; en phase A, aucune variable obligatoire) ; `src/lib/brand.ts` (nom provisoire).
- `CLAUDE.md` : commandes, règles des sections 0 et 2, arborescence, « une règle financière vit dans `src/domain` avec ses tests », « ne pas modifier une migration déjà appliquée : en ajouter une ».
- `docs/adr/` avec les 9 décisions d'architecture de la section 3, `docs/DECISIONS.md`, `docs/PLAN-CHANGELOG.md`.
- Page d'accueil vide avec le nom provisoire et « en construction ».
- **À valider.** Le projet démarre ; la capture s'affiche ; le nom provisoire convient.

### V1 Direction visuelle et composants de base

- Page `/styleguide` en **trois variantes** : (1) clair et éditorial, (2) sombre et dense de type terminal de marché, (3) neutre fintech moderne.
- Chaque variante montre : jetons (couleurs sémantiques, typographie avec chiffres tabulaires, espacements, rayons), boutons, champs, cartes, onglets, tableau, info-bulle, fenêtre de dialogue, badges de paliers (Bronze, Argent, Or, Platine, Diamant), indicateurs de hausse et de baisse (couleur **et** signe), états vide et de chargement.
- shadcn/ui installé (Button, Input, Textarea, Select, Tabs, Card, Badge, Dialog, DropdownMenu, Tooltip, Table, Skeleton, Toast).
- `src/lib/format.ts` (fr-FR) avec tests : `formatEur`, `formatPct`, `formatNumber`, `formatDate`, `formatRelativeTime`.
- **À valider.** Choix d'une variante (ou mélange), ajustement des couleurs, lisibilité des chiffres. Les variantes écartées sont ensuite supprimées ; `docs/design/DESIGN.md` documente la direction retenue.

### V2 Coque du site

- En-tête (logo provisoire, navigation : Accueil, Forum, Chat, Valeurs, Portefeuilles, Classement, recherche, menu utilisateur), pied de page, bandeau de démonstration, navigation mobile (menu ou barre basse), pages 404 et erreur, `loading.tsx`.
- **À valider.** Hiérarchie de la navigation, place du chat, comportement mobile.

### V3 Accueil

- Fil « Tendances / Récents », colonne latérale : valeurs les plus discutées, aperçu du classement (marqué provisoire), salons de chat actifs, règles de la communauté.
- **À valider.** Ce qu'un visiteur comprend en 10 secondes ; ordre des blocs.

### V4 Forum : catégories et liste de fils

- `/forum` (catégories : Actions France, ETF et gestion passive, Macroéconomie, Résultats et publications, Analyse fondamentale, Débutants, Discussions libres) et `/forum/[slug]` : titre, auteur, valeur liée, score, commentaires, ancienneté ; tri tendance, récents, top.
- **À valider.** Densité de la liste, mobile, rendu des valeurs liées.

### V5 Forum : un fil et la création

- Fil complet, arbre de commentaires repliable (6 niveaux), votes, signalement, éditeur de réponse avec aperçu markdown ; page « nouveau fil ».
- **À valider.** Lecture d'un long fil ; confort de l'éditeur.

### V6 Valeurs : annuaire et fiche

- `/valeurs` (40 valeurs, recherche, filtre sectoriel) et `/valeurs/[symbole]` : dernier cours simulé et variation, graphique (1M, 3M, 6M, 1A, Max ; alternative tableau accessible), fils liés, portefeuilles détenant la valeur, lien vers le salon de chat de la valeur.
- **À valider.** Graphique (lisibilité, mobile) ; informations affichées.

### V7 Portefeuilles : fiche, création, ticket d'ordre

- Fiche : propriétaire, thème, thèse ; indicateurs (valeur, rendement, volatilité, Sharpe, drawdown, rang et palier ou « non classé : n / 60 jours ») ; graphique valeur vs indice base 100 ; positions (long/short, poids, plus-value latente) ; journal des transactions avec thèse dépliable.
- Création : nom, thème, description de la thèse, capital fixe de 100 000 €, frais affichés.
- Ticket d'ordre : achat, vente, vente à découvert, rachat ; aperçu (coût, frais, cash disponible après) ; règle « exécuté au cours de clôture du prochain jour de bourse » visible ; thèse obligatoire (compteur de caractères) ; liste des ordres en attente avec annulation.
- **À valider.** Lisibilité du journal de thèses ; clarté du ticket ; indicateurs affichés.

### V8 Classement et méthodologie

- `/classement` : tableau, filtres de période (depuis le début, 6 mois, 3 mois), paliers, avertissement « classement provisoire » ; `/methodologie` : exécution à J+1, formules, éligibilité, limites.
- **À valider.** Compréhension par un non-spécialiste.

### V9 Profils et paramètres

- `/profil/[pseudo]` : bio, badges d'engagement et de performance, portefeuilles, fils, suivi ; page paramètres (profil, suppression de compte).
- **À valider.** Ce que chaque membre met en avant.

### V10 Chat en direct (visuel, messages simulés)

- Page `/chat` : salons à gauche (Général, thèmes, valeurs), fil de messages au centre, membres connectés à droite (repliable sur mobile).
- Message : pseudo, palier ou badge, heure, texte brut ; réponse citée ; réactions limitées à trois (utile, discutable, signaler) en icônes sobres ; défilement automatique vers le bas avec bouton « nouveaux messages » ; mention `$SYMBOLE` transformée en lien.
- Saisie : 500 caractères maximum avec compteur ; mention « mode lent » (un message toutes les 2 secondes) ; règles du salon en en-tête.
- Panneau de chat réduit accessible de toutes les pages (bulle en bas à droite) avec le salon Général.
- États : salon vide, connexion perdue (« reconnexion… »), message masqué par la modération.
- Une boucle côté client simule l'arrivée de messages fictifs pour juger rendu et rythme.
- Par défaut (règle 7) : sans sons, sans notifications push, sans indicateur « en train d'écrire », sans séries de connexions.
- **À valider.** Disposition desktop et mobile ; lisibilité à 50 messages par minute ; distinction chat et forum.

### V11 Connexion, inscription, onboarding

- Connexion, inscription sur invitation, choix du pseudo, réinitialisation du mot de passe, états d'erreur.
- **À valider.** Parcours d'un nouvel utilisateur.

### V12 Modération (visuel)

- `/admin/moderation` : file de signalements (fils, commentaires, messages de chat), actions masquer, restaurer, rejeter, journal ; `/admin/simulation` (bouton « avancer d'un jour », sans effet en phase A).
- **À valider.** Efficacité pour traiter 20 signalements.

**JALON A (fin de V12).** Parcours complet navigable en données fictives, captures archivées. Décision du propriétaire : poursuivre vers la phase B, modifier, ou arrêter.

---

## 5. PHASE B : brancher le back-end, une page à la fois

**Règle de travail de la phase B.** Chaque étape remplace l'implémentation fictive d'**un** dépôt de données par la version réelle. Les tests s'écrivent **avant** le code et doivent échouer d'abord. À la fin de chaque étape, comparer les captures avec celles de la phase A : **aucun changement visuel** sauf validation explicite. Revue du propriétaire aux jalons B et C ; entre les jalons, avancer sans s'arrêter.

### Modèle de données (migrations Supabase, utilisé en phase B)

Extensions : `citext`, `pgcrypto`. Énumérations : `user_role (member, moderator, admin)`, `order_side (buy, sell, short, cover)`, `order_status (pending, filled, rejected)`, `target_type (thread, comment)`, `report_status (open, actioned, dismissed)`, `badge_kind (engagement, performance)`.

| Table | Colonnes clés et contraintes |
|---|---|
| `profiles` | `id` = `auth.users.id`, `username` citext unique `^[a-z0-9_]{3,20}$`, `display_name`, `bio` ≤ 500, `role` défaut `member`, `is_demo` bool, `created_at`, `deleted_at` |
| `invite_codes` | `code` pk, `created_by`, `used_by`, `used_at` |
| `categories` | `id`, `slug` unique, `name`, `description`, `sort_order` |
| `instruments` | `id`, `isin` unique nullable, `symbol`, `name`, `exchange` défaut `XPAR`, `sector`, `currency` défaut `EUR`, `is_benchmark` |
| `threads` | `id`, `author_id`, `category_id`, `instrument_id` nullable, `title` 5–140, `body_md` ≤ 20 000, `score`, `comment_count`, `created_at`, `edited_at`, `hidden_at`, `hidden_reason` |
| `comments` | `id`, `thread_id`, `parent_id` nullable, `author_id`, `body_md` ≤ 10 000, `depth` ≤ 6, `score`, `created_at`, `edited_at`, `hidden_at` |
| `votes` | pk (`user_id`, `target_type`, `target_id`), `value` ∈ {-1, 1} |
| `follows` | pk (`follower_id`, `followee_id`), pas d'auto-suivi |
| `portfolios` | `id`, `owner_id`, `name` 3–60, `theme`, `description_md`, `initial_cash` défaut 100000, `fee_bps` défaut 10, `created_at`, `archived_at` |
| `orders` | `id`, `portfolio_id`, `instrument_id`, `side`, `quantity` > 0, `rationale_md` ≥ 20 caractères, `placed_on` (date du dernier cours connu), `idempotency_key` unique par portefeuille, `status`, `reject_reason`, `placed_at` |
| `transactions` | `id`, `order_id`, `portfolio_id`, `instrument_id`, `side`, `quantity`, `price`, `fee`, `trade_date`, `created_at` ; **immuable** (trigger qui interdit UPDATE et DELETE) |
| `prices_eod` | pk (`instrument_id`, `date`), `close` > 0, `source` défaut `simulated` |
| `portfolio_snapshots` | pk (`portfolio_id`, `date`), `nav`, `cash`, `long_mv`, `short_mv` |
| `portfolio_metrics` | pk (`portfolio_id`, `period`), `as_of`, `n_days`, `total_return`, `ann_return`, `vol`, `sharpe`, `max_drawdown`, `excess_return`, `eligible`, `rank`, `tier` ; `period` ∈ {`all`, `6m`, `3m`} |
| `badges` / `user_badges` | `code` pk, `kind`, `name`, `description` / (`user_id`, `badge_code`, `awarded_at`, `context` jsonb) |
| `reports` | `id`, `reporter_id`, `target_type`, `target_id`, `reason`, `details`, `status`, `created_at`, `resolved_by` |
| `chat_rooms` | `id`, `slug` unique, `name`, `instrument_id` nullable, `is_default`, `created_at` |
| `chat_messages` | `id`, `room_id`, `author_id`, `body` ≤ 500 (texte brut), `reply_to` nullable, `created_at`, `hidden_at`, `hidden_reason` ; index `(room_id, created_at desc)` |
| `chat_reactions` | pk (`message_id`, `user_id`, `kind`), `kind` ∈ {`useful`, `doubtful`} |
| `audit_log` | `id`, `actor_id`, `action`, `target_type`, `target_id`, `meta` jsonb, `created_at` |

**Triggers.** Création du profil à l'inscription avec pseudo provisoire `user_<8 caractères>` ; mise à jour de `score` et `comment_count` ; `updated_at` ; blocage de la modification de `role` et `is_demo` par l'utilisateur ; immutabilité de `transactions`.

**Politiques RLS (résumé, à tester en pgTAP)**

| Table | Lecture | Écriture |
|---|---|---|
| `profiles` | tous (non supprimés) | sa propre ligne, hors `role`, `is_demo` |
| `threads`, `comments` | tous sauf masqués (auteur et modérateurs voient tout) | insertion comme auteur ; édition par l'auteur dans les 15 minutes ; masquage par modérateur |
| `votes` | les siens | les siens |
| `portfolios` | tous | propriétaire ; pas de suppression (archivage) |
| `orders` | propriétaire uniquement | insertion par propriétaire via action serveur ; pas de mise à jour client |
| `transactions`, `portfolio_snapshots`, `portfolio_metrics`, `prices_eod`, `user_badges` | tous | service role uniquement |
| `instruments`, `categories`, `badges` | tous | service role uniquement |
| `reports` | les siens + modérateurs | insertion par utilisateur connecté |
| `audit_log` | modérateurs et admins | service role uniquement |
| `chat_rooms` | tous | service role (création de salons par admin) |
| `chat_messages` | tous sauf masqués (auteur et modérateurs voient tout) | insertion comme auteur ; aucune modification du texte ; masquage par modérateur |
| `chat_reactions` | tous | les siennes |
| `invite_codes` | aucun accès client | RPC `redeem_invite(code text)` uniquement |


### Carte des routes

| Route | Contenu |
|---|---|
| `/` | Accueil : fil « Tendances / Récents », valeurs les plus discutées, aperçu du classement (marqué provisoire si peu de portefeuilles éligibles) |
| `/chat`, `/chat/[salon]` | Chat en direct : salons, messages, membres connectés ; panneau réduit accessible partout |
| `/forum`, `/forum/[slug]` | Catégories, liste de fils (tri : tendance, récents, top 24 h / 7 j / tout) |
| `/forum/fil/[id]` | Fil, arbre de commentaires repliable, éditeur markdown avec aperçu |
| `/valeurs`, `/valeurs/[symbol]` | Annuaire ; fiche : cours simulés, graphique (1M, 3M, 6M, 1A, Max), fils liés, portefeuilles détenant la valeur |
| `/portefeuilles`, `/portefeuilles/nouveau`, `/portefeuilles/[id]` | Liste, création, fiche (indicateurs, graphique vs indice base 100, positions, journal des transactions avec thèse) |
| `/portefeuilles/[id]/ordre` | Ticket d'ordre |
| `/classement` | Classement par période, filtres, avertissement sur l'historique minimal |
| `/methodologie` | Règles d'exécution, formules, critères d'éligibilité, limites |
| `/profil/[pseudo]` | Bio, badges, portefeuilles, fils |
| `/connexion`, `/inscription`, `/onboarding`, `/parametres` | Authentification sur invitation, choix du pseudo, suppression de compte |
| `/admin/moderation`, `/admin/simulation` | Signalements ; bouton « avancer d'un jour » (rôle admin, `ENABLE_SIMULATION_ADMIN=true`) |
| `/mentions-legales`, `/confidentialite`, `/regles` | Pages provisoires, à faire valider |


### Points de contrôle à tester (Review Focus)

Chaque ligne a son test dans la tâche indiquée.

1. **Vente supérieure à la position, vente à découvert hors limite, cash négatif** : rejet explicite avec code, aucun état négatif (B6).
2. **Ordre exécuté un jour sans cours, week-end ou jour férié** : exécution au prochain jour de bourse, jamais à un cours inexistant (B3, B8).
3. **Portefeuille avec 0 ou 1 jour d'historique, volatilité nulle** : métriques `null`, jamais `NaN`, `Infinity` ni division par zéro ; affichage « non classé : n / 60 jours » (B3, B7).
4. **Contenu hostile** : script dans le markdown, lien `javascript:`, 100 000 caractères, pseudo imitant un autre (homoglyphes), `$` suivi d'un montant, ticker inexistant (B4).
5. **Concurrence** : deux envois du même ordre (double clic), deux ordres simultanés sur le même portefeuille ; un seul effet (clé d'idempotence, verrou par portefeuille) (B8).
6. **Chat** : message de 501 caractères, rafale de 21 messages en une minute, lien d'un compte de moins de 24 h, texte avec HTML, message masqué visible d'un tiers : tous refusés ou invisibles (B11).
7. Suppression de compte : contenu anonymisé (« compte supprimé »), portefeuilles conservés mais détachés du pseudo (B13).


#### B1 Base de données, migrations, RLS

**Fichiers.** `supabase/config.toml`, `supabase/migrations/*.sql`, `supabase/seed.sql`, `supabase/tests/*.sql`.

- [ ] `supabase init` ; migrations ordonnées : extensions et énumérations ; tables du « Modèle de données » ; index (`threads(category_id, created_at desc)`, `threads(instrument_id)`, `comments(thread_id, created_at)`, `transactions(portfolio_id, trade_date)`, `orders(portfolio_id, status)`) ; triggers ; fonctions ; politiques RLS.
- [ ] RPC `redeem_invite(code text) returns void` : marque le code utilisé par `auth.uid()`, échoue si déjà utilisé.
- [ ] `seed.sql` : catégories (Actions France, ETF et gestion passive, Macroéconomie, Résultats et publications, Analyse fondamentale, Débutants, Discussions libres) et un code d'invitation de test.
- [ ] Écrire les tests pgTAP **avant** les politiques correspondantes (rouge, puis vert) :
  - anonyme ne peut ni insérer un fil ni lire `orders` ;
  - un utilisateur ne peut pas modifier le portefeuille d'un autre ;
  - un client ne peut pas insérer dans `transactions` ni `portfolio_metrics` ;
  - `UPDATE` et `DELETE` sur `transactions` échouent même en service role ;
  - un membre ne peut pas se donner `role = 'admin'` ;
  - le score d'un fil suit les votes (insertion, changement, retrait) ;
  - `rationale_md` de moins de 20 caractères est refusé ; `quantity <= 0` refusé.
- [ ] `pnpm db:reset` rejoue tout depuis zéro ; générer les types TypeScript (`supabase gen types`) dans `src/server/db.types.ts`.
- [ ] Ajouter `supabase test db` à la CI.

**Acceptation.** `pnpm db:reset && pnpm test:db` passent ; chaque ligne du tableau RLS du « Modèle de données » a au moins un test.

#### B2 Authentification, invitations, profils

**Fichiers.** `src/server/supabase/{client,server,admin}.ts`, `src/middleware.ts`, `src/app/(auth)/*`, `src/server/actions/auth.ts`, `tests/e2e/auth.spec.ts`.

- [ ] Clients Supabase : navigateur, serveur (cookies), admin (service role, uniquement sous `scripts/` et jamais importé par `src/app`). Règle ESLint `no-restricted-imports` pour le garantir.
- [ ] Middleware : rafraîchit la session, protège `/portefeuilles/nouveau`, `/portefeuilles/*/ordre`, `/parametres`, `/admin/*`, ajoute `X-Robots-Tag: noindex`.
- [ ] Inscription : e-mail + mot de passe + code d'invitation (appelle `redeem_invite`), confirmation d'e-mail, écran `/onboarding` pour choisir le pseudo (validation Zod du motif `username` du « Modèle de données », unicité, mots réservés : `admin`, `moderateur`, `support`, `claude`).
- [ ] Connexion, déconnexion, réinitialisation de mot de passe.
- [ ] Anti-usurpation : normalisation Unicode NFKC et refus des pseudos non ASCII dans le prototype (pseudo `[a-z0-9_]` uniquement).
- [ ] Test e2e : inscription avec code valide → onboarding → profil visible ; code réutilisé → refus ; accès anonyme à une page protégée → redirection vers `/connexion`.

**Acceptation.** Parcours complet fonctionnel en local (e-mails lus via l'interface Inbucket de Supabase) ; aucun appel à `service_role` côté navigateur (vérifié par la règle ESLint).

#### B3 Domaine pur : argent, calendrier, prix simulés, métriques, classement, score de tendance

**Fichiers.** `src/domain/money.ts`, `src/domain/calendar.ts`, `src/domain/prices/generate.ts`, `src/domain/metrics/index.ts`, `src/domain/ranking/index.ts`, `src/domain/forum/hot.ts` et un fichier `*.test.ts` par module.

**Interfaces produites**

```ts
// money.ts
export type Dec = Decimal
export const D: (v: Decimal.Value) => Dec
// calendar.ts   (dates au format 'YYYY-MM-DD')
export function isTradingDay(date: string): boolean
export function nextTradingDay(date: string): string        // strictement postérieur
export function tradingDaysBetween(from: string, to: string): string[] // inclusif
// prices/generate.ts
export function mulberry32(seed: number): () => number
export function nextClose(prev: number, seedKey: string, mu: number, sigma: number): number
// metrics/index.ts
export interface Metrics { n: number; totalReturn: number|null; annReturn: number|null; vol: number|null; sharpe: number|null; maxDrawdown: number|null }
export function computeMetrics(navs: number[]): Metrics     // n = nombre de rendements
export function excessReturn(navs: number[], bench: number[]): number|null
// ranking/index.ts
export type Tier = 'bronze'|'argent'|'or'|'platine'|'diamant'
export const MIN_HISTORY_DAYS = 60   // prototype ; cible production : 252
export const MIN_ELIGIBLE_FOR_TIERS = 20
export const MIN_TRADES = 5
export function rankPortfolios(rows: {id:string; sharpe:number|null; maxDrawdown:number|null; n:number; trades:number}[]): {id:string; rank:number|null}[]
export function tierForRank(rank: number, total: number): Tier|null
// forum/hot.ts
export function hotScore(score: number, createdAt: Date): number
```

- [ ] Tests d'abord, chacun doit échouer avant l'implémentation :
  - `isTradingDay('2026-12-25') === false`, `isTradingDay('2026-04-03') === false` (Vendredi saint), `isTradingDay('2026-04-06') === false` (lundi de Pâques), `isTradingDay('2026-04-07') === true`, week-end faux ; `nextTradingDay('2026-12-24') === '2026-12-28'` (25 férié, 26 samedi, 27 dimanche).
  - `nextClose` est déterministe (même graine, même résultat), toujours > 0 sur 10 000 tirages ; `mulberry32` répétable.
  - `computeMetrics([100, 110, 99, 108.9])` : `totalReturn ≈ 0.089`, `maxDrawdown ≈ -0.10` (précision 1e-10), `vol ≈ 1.833` (précision 3 décimales ; écart type échantillon de [0,1, -0,1, 0,1] × √252), `n === 3`.
  - Cas limites : `computeMetrics([100])` et `computeMetrics([])` renvoient `n = 0` et toutes valeurs `null` ; navs constants → `vol = 0`, `sharpe = null` ; NAV nul ou négatif → `null` (pas d'exception).
  - `tierForRank` avec `total = 100` : rangs 1–5 diamant, 6–15 platine, 16–30 or, 31–60 argent, 61–100 bronze ; avec `total = 20` : 1 diamant, 2–3 platine, 4–6 or, 7–12 argent, 13–20 bronze ; avec `total = 19` : `null` (classement provisoire). Seuils cumulés 5 %, 15 %, 30 %, 60 %, arrondis par `ceil`.
  - `rankPortfolios` : classe par Sharpe décroissant, départage par drawdown le moins profond, exclut les lignes `n < MIN_HISTORY_DAYS`, `trades < MIN_TRADES` ou `sharpe === null` (`rank: null`).
  - `hotScore(10, t0)` égal à `hotScore(1, t0 + 45 000 s)` (précision 1e-9) ; deux fils au même instant : le plus voté passe devant ; score négatif classé sous un score nul.
- [ ] Implémenter chaque fonction ; le calendrier calcule Pâques par l'algorithme anonyme grégorien ; jours fermés : week-ends, 1er janvier, Vendredi saint, lundi de Pâques, 1er mai, 25 et 26 décembre.
- [ ] Couverture ≥ 90 % des lignes sur `src/domain` (seuil dans `vitest.config.ts`).

**Acceptation.** `pnpm test` vert, seuil de couverture respecté, aucune importation de Next, React ou Supabase dans `src/domain` (règle ESLint).

#### B4 Forum

**Fichiers.** `src/lib/markdown.ts`, `src/server/repositories/forum.ts`, `src/server/actions/forum.ts`, `src/app/forum/**`, `src/components/forum/*`, tests unitaires et e2e.

**Interfaces produites**

```ts
export type Result<T> = { ok: true; data: T } | { ok: false; error: { code: string; message: string } }
export function createThread(input: { categorySlug: string; title: string; bodyMd: string; instrumentSymbol?: string }): Promise<Result<{ id: string }>>
export function createComment(input: { threadId: string; parentId?: string; bodyMd: string }): Promise<Result<{ id: string }>>
export function castVote(input: { targetType: 'thread'|'comment'; targetId: string; value: -1|0|1 }): Promise<Result<{ score: number }>>
export function reportContent(input: { targetType: 'thread'|'comment'; targetId: string; reason: string; details?: string }): Promise<Result<null>>
export function renderMarkdown(md: string): string  // HTML assaini, sans HTML brut
```

- [ ] Écrire les tests markdown : `<script>`, `onerror=`, `javascript:` et `data:` neutralisés ; tableaux et listes rendus ; liens externes avec `rel="nofollow noopener noreferrer ugc"` ; `$AIR` devient un lien si l'instrument existe ; `$5`, `$ABC123` et `$INCONNU` restent du texte.
- [ ] Implémenter `renderMarkdown` (react-markdown, rehype-sanitize, liste blanche d'éléments).
- [ ] Repositories : liste de fils par catégorie avec tri `hot` (via `hotScore`, calculé à la lecture sur les 200 derniers fils), `new`, `top` (24 h, 7 j, tout) ; pagination par curseur (clé `(created_at, id)`), jamais par OFFSET.
- [ ] Commentaires : lecture à plat puis assemblage en arbre côté serveur, profondeur max 6 (au-delà, réponse rattachée au niveau 6), repli et lien « voir la suite ».
- [ ] Actions : validation Zod, limitation de débit (compte de lignes sur 1 h : 5 fils, 30 commentaires ; moitié de ces plafonds pour un compte de moins de 24 h ; plus de 2 liens refusés pour un compte de moins de 24 h), édition dans les 15 minutes, jamais de suppression physique.
- [ ] Brancher les pages V4 et V5 (déjà validées visuellement) sur ces dépôts et ces actions, **sans changer leur rendu**.
- [ ] Tests e2e : publier un fil, commenter, répondre, voter, signaler ; un second utilisateur voit le contenu ; un contenu masqué n'est plus visible.

**Acceptation.** Le test des 5 types de contenu hostile (« Points de contrôle », n° 4) passe ; navigation clavier sur l'arbre de commentaires ; aucune requête N+1 (au plus 3 requêtes pour une page de fil, vérifié en test d'intégration).

#### B5 Instruments, prix simulés, pages valeur

**Fichiers.** `src/providers/prices/{PriceProvider.ts,DbPriceProvider.ts}`, `scripts/seed-instruments.ts`, `scripts/seed-prices.ts`, `src/app/valeurs/**`, `src/components/charts/PriceChart.tsx`.

**Interfaces produites**

```ts
export interface PriceProvider {
  getLatestClose(instrumentId: string): Promise<{ date: string; close: Dec } | null>
  getCloseOn(instrumentId: string, date: string): Promise<Dec | null>
  getSeries(instrumentId: string, from: string, to: string): Promise<{ date: string; close: Dec }[]>
}
```

- [ ] Seed de 40 instruments de la bourse de Paris (nom, symbole, secteur ; **ISIN uniquement s'il est vérifié dans une source officielle, sinon laisser vide : ne jamais en inventer**) plus un indice de référence synthétique `is_benchmark = true`. Les prix sont **simulés** : le bandeau « Données de démonstration » et la mention « cours fictifs » apparaissent sur chaque fiche.
- [ ] Générer 400 jours de bourse d'historique par `nextClose` (graine = symbole + date, mu et sigma par secteur), écrire dans `prices_eod` avec `source = 'simulated'`.
- [ ] `DbPriceProvider` : implémentation lisant `prices_eod` ; test d'intégration (base locale) sur les trois méthodes, y compris cours manquant → `null`.
- [ ] Brancher les pages V6 (annuaire, fiche, graphique) sur `DbPriceProvider` et la base, sans changement visuel ; remplacer le générateur de cours fictifs de `src/mocks` par `src/domain/prices`.

**Acceptation.** Les 40 fiches se chargent en moins de 1 s en local ; aucun cours ≤ 0 dans la base ; le graphique reste lisible à 375 px.

#### B6 Moteur de portefeuille pur

**Fichiers.** `src/domain/portfolio/{types.ts,apply.ts,valuation.ts,replay.ts,constants.ts}` + tests, dont `apply.property.test.ts`.

**Interfaces produites**

```ts
export type Side = 'buy' | 'sell' | 'short' | 'cover'
export interface Position { instrumentId: string; quantity: Dec /* < 0 pour une vente à découvert */; avgCost: Dec }
export interface PortfolioState { cash: Dec; positions: Map<string, Position>; realizedPnl: Dec; totalFees: Dec; initialCash: Dec }
export type Rejection = 'INVALID_QUANTITY' | 'INSUFFICIENT_CASH' | 'INSUFFICIENT_POSITION' | 'SHORT_LIMIT_EXCEEDED' | 'WRONG_SIDE_FOR_POSITION'
export interface Fill { instrumentId: string; side: Side; quantity: Dec; price: Dec; fee: Dec; tradeDate: string }
export function applyOrder(state: PortfolioState, order: { instrumentId: string; side: Side; quantity: Dec }, price: Dec, feeBps: number, tradeDate: string, prices: Map<string, Dec>):
  { ok: true; state: PortfolioState; fill: Fill } | { ok: false; reason: Rejection }
export function valuation(state: PortfolioState, prices: Map<string, Dec>): { nav: Dec; longMv: Dec; shortMv: Dec; availableCash: Dec }
export function replay(initialCash: Dec, fills: Fill[]): PortfolioState
export const MAX_SHORT_RATIO = 0.5   // valeur de marché des positions courtes ≤ 50 % de la NAV
```

**Règles (à documenter dans la méthodologie)**
- `buy` / `sell` : positions longues uniquement. `short` / `cover` : positions courtes uniquement. Un `buy` sur une valeur vendue à découvert est rejeté (`WRONG_SIDE_FOR_POSITION`), idem les autres croisements.
- Frais = `quantité × prix × feeBps / 10 000`, jamais arrondis avant le calcul final ; arrondi à 2 décimales à l'enregistrement.
- Effet sur le cash : `buy` −(coût + frais) ; `sell` +(produit − frais) ; `short` +(produit − frais) ; `cover` −(coût + frais).
- `availableCash = cash − shortMv` (le produit d'une vente à découvert est bloqué en garantie). `buy` exige `availableCash ≥ coût + frais`. Aucun levier. `cover` exige `cash ≥ coût + frais`.
- `short` : après l'ordre, `shortMv ≤ MAX_SHORT_RATIO × NAV`.
- Coût moyen mis à jour à l'augmentation ; plus-value réalisée (hors frais) calculée à la réduction ; frais cumulés dans `totalFees`.
- Pas d'appel de marge ni de liquidation forcée dans le prototype : si `availableCash` devient négatif par évolution des cours, seules les nouvelles ouvertures sont bloquées.

- [ ] Tests d'exemple (valeurs exactes, frais 10 pb, capital 100 000) :
  - achat 100 à 50 : frais 5,00, cash 94 995,00, position 100 à 50.
  - puis vente 40 à 60 : frais 2,40, cash 97 392,60, `realizedPnl = 400,00`, position 60.
  - vente de 61 sur une position de 60 → `INSUFFICIENT_POSITION`.
  - achat dont le coût dépasse `availableCash` → `INSUFFICIENT_CASH` ; quantité 0 ou négative → `INVALID_QUANTITY`.
  - `short` 100 à 50 : cash +4 995 (produit 5 000 − frais 5) ; `shortMv = 5 000` ; un `short` poussant `shortMv` au-dessus de 50 % de la NAV → `SHORT_LIMIT_EXCEEDED`.
- [ ] Tests de propriété (fast-check, séquences aléatoires d'ordres valides ou non) : après chaque ordre accepté, `cash ≥ 0` ; `nav = initialCash + realizedPnl + unrealizedPnl − totalFees` (précision 1e-8) ; `replay(initialCash, fills)` reproduit exactement l'état obtenu en appliquant les ordres un par un ; un ordre rejeté laisse l'état inchangé.
- [ ] Implémenter ; couverture ≥ 95 % sur `src/domain/portfolio`.

**Acceptation.** Tous les tests passent, y compris 1 000 séquences aléatoires par propriété.

#### B7 Données de démonstration issues du moteur et branchement des pages portefeuille et classement

**Fichiers.** `scripts/seed-demo.ts`, `src/server/repositories/portfolios.ts`, `src/app/portefeuilles/**`, `src/app/classement/**`, `src/app/methodologie/**`, `src/components/portfolio/*`.

- [ ] `seed-demo` : 12 profils `is_demo = true` (pseudos évidents : `demo_alpha`, etc.), avec le libellé « Profil de démonstration » visible partout ; 25 fils et 100 commentaires ; 12 portefeuilles thématiques avec ~150 jours d'historique **produits en rejouant des ordres via le moteur de B6** (transactions datées insérées en service role, puis snapshots calculés ; aucune valeur liquidative inventée).
- [ ] Calculer snapshots et métriques avec `computeMetrics` et `rankPortfolios` ; insérer dans `portfolio_snapshots` et `portfolio_metrics` (service role).
- [ ] Brancher les pages V7 (fiche, positions, journal) et V8 (classement, méthodologie) sur la base, sans changement visuel ; comparer les captures.

**Acceptation.** Les pages de portefeuille et de classement affichent les mêmes écrans qu'en phase A avec des données issues du moteur ; captures comparées.
#### B8 Ordres, exécution à J+1, boucle de simulation

**Fichiers.** `src/server/actions/orders.ts`, `scripts/jobs/{fill-orders,snapshots,rankings,advance-day}.ts`, `scripts/lib/db.ts`, tests d'intégration.

**Interfaces produites**

```ts
export function placeOrder(input: { portfolioId: string; instrumentSymbol: string; side: Side; quantity: string; rationaleMd: string; idempotencyKey: string }): Promise<Result<{ orderId: string }>>
export function fillPendingOrders(asOfDate: string): Promise<{ filled: number; rejected: number }>
export function advanceOneDay(): Promise<{ date: string }>   // idempotent
```

- [ ] Tests d'intégration d'abord (base locale) :
  - `placeOrder` enregistre un ordre `pending` avec `placed_on` = dernière date de cours ; la même `idempotencyKey` rejouée renvoie le même `orderId` sans doublon.
  - ordre passé un vendredi : exécuté au cours du lundi suivant (`nextTradingDay`).
  - deux ordres d'achat simultanés dont la somme dépasse le cash : un exécuté, un rejeté `INSUFFICIENT_CASH` (traitement séquentiel par `placed_at` sous verrou).
  - `advanceOneDay` appelé deux fois de suite pour la même date ne produit aucun doublon (prix, transactions, snapshots).
  - une `transaction` n'existe que si l'ordre associé est `filled`.
- [ ] `placeOrder` : validation Zod, vérification indicative avec l'état courant (UX), exigence de thèse ≥ 20 caractères, limitation de débit (60 ordres par jour et par portefeuille), propriétaire seulement.
- [ ] `fillPendingOrders` : par portefeuille, `pg_advisory_xact_lock`, rejouer l'état depuis les transactions, appliquer les ordres `pending` avec `placed_on < asOfDate` dans l'ordre de `placed_at`, écrire transactions et statuts dans une seule transaction SQL.
- [ ] `advanceOneDay` : calculer la prochaine date de bourse, générer les cours (B3), exécuter les ordres, écrire les snapshots, recalculer métriques et rangs pour chaque période, attribuer les badges (B10), le tout dans l'ordre et de façon idempotente.
- [ ] Page `/admin/simulation` (admin, activée par variable) avec bouton et journal des dernières exécutions.

**Acceptation.** Les tests des points de contrôle n° 2 et n° 5 passent ; `pnpm job:advance-day` exécuté 10 fois consécutives produit 10 dates distinctes sans erreur.

#### B9 Interface de trading et journal de thèses

**Les écrans existent depuis V7 : cette étape les branche.**

**Fichiers.** `src/app/portefeuilles/nouveau`, `src/app/portefeuilles/[id]/ordre`, `src/components/portfolio/{OrderTicket,OrdersTable,CreatePortfolioForm}.tsx`.

- [ ] Création de portefeuille : nom, thème (liste + libre), description de la thèse, capital initial fixe 100 000 € (non modifiable), frais affichés.
- [ ] Ticket d'ordre : sélection de valeur, sens (achat, vente, vente à découvert, rachat), quantité, aperçu (coût estimé, frais, cash disponible après, règle d'exécution « au cours de clôture du prochain jour de bourse »), thèse obligatoire avec compteur de caractères.
- [ ] Liste des ordres en attente (visible du propriétaire) avec annulation possible tant que `pending` (action `cancelOrder` ; test : impossible une fois `filled`).
- [ ] Messages d'erreur en français pour chaque code de rejet ; état de chargement ; protection contre le double clic (désactivation + clé d'idempotence générée à l'ouverture du formulaire).
- [ ] Tests e2e : créer un portefeuille, passer un ordre, voir « en attente », avancer d'un jour via l'admin, constater position et transaction avec la thèse.

**Acceptation.** Boucle complète fonctionnelle : ordre → exécution J+1 → position → performance → classement.

#### B10 Snapshots, classement, badges

**Fichiers.** `scripts/jobs/{snapshots,rankings,badges}.ts`, `src/domain/badges/index.ts`, `src/components/portfolio/TierBadge.tsx`, tests.

- [ ] Snapshots : valeur liquidative, cash, valeurs de marché longues et courtes pour chaque jour de bourse ; reconstruction complète possible depuis les transactions (test : reconstruire et comparer aux snapshots existants).
- [ ] Classement par période (`all`, `6m`, `3m`) via `rankPortfolios` et `tierForRank` ; `eligible` = historique ≥ `MIN_HISTORY_DAYS` et au moins `MIN_TRADES` transactions exécutées (règle portée par `rankPortfolios`).
- [ ] Badges d'**engagement** uniquement basés sur la qualité des contributions : `first_thread` (premier fil publié), `first_thesis` (première transaction avec thèse), `helpful_10` (10 commentaires de score ≥ 3), `deep_debate` (fil avec ≥ 10 commentaires de ≥ 5 auteurs). Fonction pure `badgesFor(stats): string[]` testée ; attribution idempotente.
- [ ] Badges de **performance** : les paliers Bronze, Argent, Or, Platine, Diamant du portefeuille, affichés uniquement pour un portefeuille éligible quand `total ≥ 20`.
- [ ] Vérifier qu'aucun badge ne dépend de la fréquence de connexion, de transaction ou de publication.

**Acceptation.** Tests unitaires de `badgesFor` ; job idempotent ; le classement de la page `/classement` correspond au contenu de `portfolio_metrics`.

#### B11 Chat en direct : branchement et règles

**Fichiers.** `src/server/repositories/chat.ts`, `src/server/actions/chat.ts`, `src/components/chat/*` (existants depuis V10), `supabase/migrations/*_chat.sql`, `supabase/tests/chat.sql`, `tests/e2e/chat.spec.ts`.

**Interfaces produites**

```ts
export function sendChatMessage(input: { roomSlug: string; body: string; replyTo?: string; idempotencyKey: string }): Promise<Result<{ id: string }>>
export function reactToMessage(input: { messageId: string; kind: 'useful' | 'doubtful' | null }): Promise<Result<null>>
export function reportChatMessage(input: { messageId: string; reason: string }): Promise<Result<null>>
export function loadMessages(input: { roomSlug: string; before?: { createdAt: string; id: string }; limit?: number }): Promise<{ createdAt: string; id: string; authorUsername: string; body: string; replyTo: string | null }[]>
```

- [ ] Tests d'abord : insertion refusée pour un anonyme ; message de 501 caractères refusé ; 21e message dans la minute refusé avec un message d'erreur clair indiquant le délai ; compte de moins de 24 h : lien refusé et plafond de 10 messages par minute ; HTML dans le texte affiché comme texte brut ; message masqué invisible pour un tiers et visible pour l'auteur et les modérateurs ; même `idempotencyKey` rejouée : un seul message ; modification du texte d'un message envoyé impossible (pgTAP).
- [ ] Migration : tables `chat_rooms`, `chat_messages`, `chat_reactions` et politiques RLS du modèle de données ; seed de 3 salons (Général, Actions France, Résultats du jour) ; un salon par valeur créé à la demande.
- [ ] Temps réel : abonnement Supabase Realtime par salon aux insertions de `chat_messages` ; chargement initial des 50 derniers messages ; pagination vers le haut par curseur `(created_at, id)` ; reconnexion automatique avec ré-synchronisation des messages manqués ; une seule souscription par salon.
- [ ] Règles : un message par 2 secondes et 20 par minute par utilisateur (par défaut) ; texte brut ; `$SYMBOLE` converti en lien si la valeur existe ; réactions limitées à `useful` et `doubtful`, une par utilisateur et par message ; signalement journalisé ; masquage par modérateur écrit dans `audit_log`.
- [ ] Rétention : tâche planifiée de purge des messages de plus de 90 jours ; indiquer la durée dans la page confidentialité.
- [ ] Brancher la page `/chat` et le panneau flottant sans changement visuel ; test e2e à deux navigateurs : un message envoyé par l'un apparaît chez l'autre en moins de 2 secondes.

**Acceptation.** Tous les tests ci-dessus passent ; le panneau flottant fonctionne sur toutes les pages ; le chat se reconnecte après une coupure réseau simulée.

**Limites connues à consigner dans le rapport d'audit (B16).** Le plan gratuit de Supabase plafonnerait à 200 les connexions Realtime simultanées (source secondaire, CloudZero, août 2026 ; à vérifier sur la page de tarifs officielle) ; un salon peu fréquenté paraît vide, d'où seulement 3 salons au départ ; les messages en direct sur des valeurs cotées relèvent des mêmes règles que le forum (règlement sur les abus de marché), d'où l'avis juridique conseillé avant ouverture publique.

#### B12 Modération et protections

- [ ] Rôles `moderator` et `admin` ; page `/admin/moderation` (file des signalements, masquer, restaurer, rejeter) ; chaque action écrit dans `audit_log`.
- [ ] Limitation de débit unifiée (`src/server/ratelimit.ts`) ; tests : sixième fil en une heure refusé, message clair avec délai.
- [ ] Détection simple de spam : plus de 2 liens ou texte identique répété par un compte < 24 h → mise en file de modération.
- [ ] En-têtes de sécurité (CSP stricte, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) ; test e2e vérifiant leur présence.
- [ ] Test d'autorisation : un membre ne peut ni appeler les actions de modération ni lire `audit_log`.

#### B13 Profils, suivis, compte et pages légales

- [ ] Page profil, bio éditable, liste de badges, portefeuilles et fils ; suivi d'un utilisateur (`follows`), compteur.
- [ ] Suppression de compte : confirmation, `deleted_at`, contenu affiché sous « compte supprimé », e-mail anonymisé, session fermée ; test e2e.
- [ ] Pages `/mentions-legales`, `/confidentialite`, `/regles` avec texte provisoire clairement marqué « à faire valider juridiquement ».
- [ ] Cookies : uniquement cookies de session essentiels, aucun traceur tiers ; documenter dans `/confidentialite`.

#### B14 Qualité, accessibilité, performance, e2e complets

- [ ] Parcours e2e : visiteur → inscription → fil → portefeuille → ordre → jour suivant → classement.
- [ ] axe-core sur chaque route : zéro violation de niveau critique ou sérieux.
- [ ] Lighthouse en CI sur 4 pages clés : cibles Performance ≥ 85 et Accessibilité ≥ 95 sur mobile émulé (seuils de départ, à ajuster avec l'expérience).
- [ ] États vides rédigés pour chaque liste ; erreurs réseau ; pages 404 et 500 dans la charte.
- [ ] Revue de requêtes : plan d'exécution des 5 requêtes les plus lourdes, index manquants ajoutés par migration.

#### B15 Déploiement privé

- [ ] Projet Supabase en région UE, migrations appliquées par la CLI, variables d'environnement séparées local / staging.
- [ ] Projet Vercel relié au dépôt, déploiements de prévisualisation protégés, `APP_ENV=staging`, `ENABLE_SIMULATION_ADMIN=true` en staging seulement.
- [ ] Générer 10 codes d'invitation pour un groupe pilote restreint.
- [ ] Sauvegardes : export planifié de la base (documenter la procédure de restauration et la tester une fois).
- [ ] Surveillance des erreurs : journal d'erreurs serveur minimal (sans données personnelles) ; documenter où lire les logs.
- [ ] README de déploiement : étapes, variables, rotation des clés.

#### B16 Audit final et passation

- [ ] Revue de sécurité : liste de contrôle (RLS sur 100 % des tables, absence de `service_role` côté client, validation Zod sur 100 % des actions, CSP, dépendances à jour, secrets absents du dépôt via recherche automatisée).
- [ ] Revue financière indépendante : recalculer à la main (tableur) la NAV, le rendement, la volatilité et le drawdown de 3 portefeuilles de démonstration ; écart toléré < 1e-6 ; conserver le tableur dans `docs/audit/`.
- [ ] Mettre à jour les ADR, `DESIGN.md`, la méthodologie, `README.md`, `CLAUDE.md`.
- [ ] Produire `docs/audit/RAPPORT.md` : ce qui est fait, ce qui ne l'est pas, dette technique connue, risques restants (dont licences de données et statut réglementaire).
- [ ] **Revue humaine finale (JALON C).**


**JALON B (fin de B10).** Boucle complète fonctionnelle : ordre → exécution J+1 → position → performance → classement, avec forum et données réelles en base. Revue du propriétaire : cohérence des règles et de la méthodologie.

**JALON C (fin de B16).** Chat en direct, modération, qualité, déploiement privé et audit terminés. Revue finale du propriétaire.

## 6. Durées indicatives (hypothèse : un développeur, 15 à 20 h par semaine, assisté par IA)

Phase A (V0 à V12) : 4 à 6 semaines. Phase B (B1 à B10) : 5 à 7 semaines. B11 à B16 : 3 à 5 semaines. Ce sont des estimations, pas des engagements ; les plus incertaines sont le moteur de portefeuille (B6) et le temps réel du chat (B11).

## 7. Définition de « terminé » pour le prototype

1. CI verte : lint, typecheck, tests unitaires, pgTAP, e2e, axe.
2. Un dépôt vierge reproduit un environnement complet avec les commandes du `README.md` en moins de 10 minutes (`pnpm install`, `pnpm db:reset`, `pnpm seed:demo`, `pnpm dev`).
3. Chaque règle du moteur de portefeuille est couverte par un test d'exemple et une propriété.
4. Aucune donnée de marché réelle, aucune clé d'API externe, aucun appel à un modèle d'IA (sauf décision contraire du propriétaire).
5. Le rapport d'audit liste explicitement les limites : données simulées, absence de licence, classement peu significatif avec peu de portefeuilles, chat et forum soumis aux règles de marché, avis juridique non obtenu.

## 8. Décisions ouvertes (aucune ne bloque le démarrage)

| Sujet | Valeur par défaut si rien n'est précisé |
|---|---|
| Nom du produit | **Olympe** (décidé le 14/12/2026), dans `src/lib/brand.ts` |
| Charte visuelle | choisie en V1 parmi 3 variantes |
| Comptes GitHub, Supabase (région UE), Vercel ; Docker installé | requis seulement pour la phase B ; la phase A fonctionne sans |
| Liste des 40 valeurs et des thèmes de portefeuilles de démonstration | sélection par défaut de V6 et V7 |
| Groupe pilote (10 personnes maximum) | à définir avant B15 |
| Mécaniques d'incitation (règle 7) | désactivées ; activables par interrupteur sur demande |

## 9. Backlog (non construit, ajoutable sur demande)

Données de marché sous licence (Euronext ou fournisseur redistribuable) ; cours intraday et suivi en direct ; opérations sur titres (dividendes, divisions, changements de ticker) ; filtre de liquidité et plafond par ligne ; coût d'emprunt des ventes à découvert ; taux sans risque et ratio d'information ; classement sur 12 mois minimum ; IA (synthèses de débats, aide à la modération) ; notifications par e-mail non incitatives ; application mobile ; analytics respectueux de la vie privée (utilisateurs actifs hebdomadaires, retour à 7 et 30 jours) ; paiement et abonnements ; avis juridique et ouverture publique ; sociétés de gestion et réseau de gérants.
