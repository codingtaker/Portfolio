# Guide des topics GitHub — classement automatique des projets

Ton portfolio lit les **topics** de chaque dépôt GitHub pour classer les projets par **technologie**, **domaine** et **type**. Ajouter les bons topics = meilleur classement et filtres plus précis, sans rien coder.

## Comment ajouter des topics

1. Ouvre le dépôt sur GitHub → page **Code**.
2. Clique sur l'engrenage ⚙️ à côté de **About** (en haut à droite).
3. Champ **Topics** : ajoute les mots-clés (séparés par des espaces/entrée), puis **Save changes**.
4. Pense aussi à remplir le champ **Website** avec l'URL de démo → le bouton « démo » s'affiche sur la carte du projet.

> Les topics doivent être en minuscules, sans accents, mots reliés par des tirets (ex. `machine-learning`).

## Mots-clés reconnus par le portfolio

### Technologie
`nextjs` · `react` · `typescript` · `node` / `express` · `python` · `java` · `ai` / `ml` / `llm` / `openai` · `database` / `postgres` / `prisma` / `mongodb` · `flutter` / `mobile` / `android` · `docker` / `aws` / `devops`

### Domaine
`ai` · `education` / `edtech` · `fintech` / `finance` / `payment` · `healthcare` · `productivity` · `saas` / `dashboard` · `data` / `analytics` · `business` / `ecommerce` / `crm`

### Type de projet
`startup` / `mvp` · `freelance` / `client` · `academic` / `university` · `professional` / `work` · `open-source` / `oss` / `library`

## Recommandations par dépôt

Les 6 projets suivants sont déjà mis en avant et catégorisés dans le portfolio (via les overrides), mais ajouter ces topics reste utile pour GitHub et la recherche :

| Dépôt | Topics recommandés |
|---|---|
| **Ia_ideas** | `nextjs` `typescript` `ai` `llm` `prisma` `postgresql` `saas` `startup` `open-source` `africa` |
| **Assistant_IA** | `nextjs` `typescript` `ai` `llm` `openai` `saas` `open-source` |
| **chatbotLBS** | `chatbot` `ai` `nlp` `education` |
| **attestp2p** | `fintech` `payment` `node` `api` `startup` |
| **appbook_Sqlite** | `flutter` `mobile` `sqlite` `productivity` `academic` |
| **miabeGa2** | `nextjs` `typescript` `fintech` `mobile` `startup` |

Pour tes autres dépôts (pense à remplir aussi la description et le Website sur GitHub) :

| Dépôt | Topics recommandés |
|---|---|
| **intelo** | `typescript` + le domaine réel (ex. `saas`, `productivity`…) |
| **target_coins** | `javascript` `finance` `fintech` `productivity` |
| **App-crm** | `crm` `business` `dashboard` |
| **APINOV-MediaInteractive** | `web` `media` `javascript` |

> Les dépôts **forkés** (ex. `mslearn-*`) sont automatiquement exclus du portfolio — pas besoin de les taguer.

## Rappel

- Un projet passe **en vedette** automatiquement s'il a ≥ 3 étoiles, ou si tu le forces via `src/data/projects-overrides.ts`.
- Pour épingler un projet **en premier**, mets `order: 1` (puis 2, 3…) dans son override — c'est déjà fait pour **IA·Ideas**.
- Pour masquer un dépôt : `"nom-du-repo": { hidden: true }` dans le même fichier.
