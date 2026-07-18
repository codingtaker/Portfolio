# Portfolio — Benicio

Plateforme portfolio premium construite avec **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** et une animation **3D légère** (React Three Fiber). Les projets se **synchronisent automatiquement depuis GitHub** et sont catégorisés par technologie, domaine et type.

## ✨ Fonctionnalités

- **Synchro GitHub automatique** — chaque nouveau repo public apparaît seul dans l'onglet Projets (aucune saisie manuelle).
- **Catégorisation intelligente** — filtres dynamiques par **technologie**, **domaine** et **type de projet**, dérivés du langage et des *topics* GitHub.
- **3D performante** — objet 3D animé dans le hero, chargé dynamiquement, désactivé sur mobile et pour `prefers-reduced-motion` (jamais de ralentissement).
- **SEO complet** — metadata, Open Graph, Twitter Cards, JSON-LD, `sitemap.xml`, `robots.txt`.
- **Performance** — Server Components, ISR (revalidation horaire), images optimisées, code-splitting.
- **Architecture feature-based**, TypeScript strict, contenu séparé du code.

## 🚀 Démarrage

```bash
npm install
cp .env.example .env.local   # puis éditez .env.local
npm run dev                  # http://localhost:3000
```

## 🔧 Variables d'environnement (`.env.local`)

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_GITHUB_USERNAME` | **Obligatoire.** Votre pseudo GitHub → source des projets. |
| `GITHUB_TOKEN` | Optionnel. Token GitHub (repos publics, sans scope) pour passer la limite d'API de 60 à 5000 req/h au build. |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (SEO, sitemap, OG). |
| `REVALIDATE_SECRET` | Secret qui protège `/api/revalidate`. |

## ✏️ Personnalisation (à faire depuis votre CV)

Tout le contenu est dans `src/data/` — aucun besoin de toucher au code :

1. **`src/data/profile.ts`** — nom, titre, pitch, à-propos, stats, services. *(cherchez les `TODO`)*
2. **`src/data/skills.ts`** — compétences par catégorie + stack.
3. **`src/data/experience.ts`** — expériences, formation, certifications.
4. **`src/data/social.ts`** — liens LinkedIn, email, etc.
5. **Photo** — remplacez `public/assets/images/my-avatar.png` par votre portrait.
6. **CV** — déposez votre CV à `public/cv.pdf` (le bouton « Download CV » pointe dessus).
7. **`src/data/projects-overrides.ts`** — *optionnel*, pour peaufiner un projet précis (titre, description, épingler en vedette, lien démo, masquer).

> 💡 Pour bien catégoriser un projet, ajoutez des **topics** sur le repo GitHub (`nextjs`, `ai`, `fintech`, `startup`, …). Le site les lit automatiquement. Renseignez aussi le champ *Website* du repo pour afficher le bouton démo.

## 🔄 Comment la synchro GitHub fonctionne

- Au **build** et toutes les **heures** (ISR `revalidate: 3600`), le site récupère vos repos via l'API GitHub, filtre les forks/archivés, catégorise et trie (vedettes puis étoiles puis récence).
- Sur Vercel, chaque **push** redéclenche aussi un déploiement → projets à jour.
- Pour un rafraîchissement **instantané** sans redéploiement, le workflow `.github/workflows/revalidate.yml` appelle `/api/revalidate`. Ajoutez les secrets `SITE_URL` et `REVALIDATE_SECRET` dans le repo.

## ☁️ Déploiement sur Vercel

1. Poussez ce dossier sur un repo GitHub.
2. Sur [vercel.com](https://vercel.com) → **New Project** → importez le repo.
3. Ajoutez les variables d'environnement (mêmes que `.env.local`, avec la vraie `NEXT_PUBLIC_SITE_URL`).
4. **Deploy**. Chaque push redéploie automatiquement.

## 🗂️ Structure

```
src/
├── app/                # routes, layout, SEO, /api/revalidate
├── components/
│   ├── layout/         # Navbar, Footer
│   ├── sections/       # Hero (+3D), About, Skills, Experience, Projects, Contact
│   ├── projects/       # ProjectCard, ProjectGrid (filtres)
│   └── ui/             # SectionReveal, SectionHeading, icônes
├── features/projects/  # service GitHub + catégorisation (logique métier)
├── data/               # ← VOTRE CONTENU (profil, skills, expérience…)
└── lib/                # utilitaires
```

## 📜 Scripts

```bash
npm run dev          # développement
npm run build        # build de production
npm run start        # serveur de production
npm run lint         # ESLint
npm run type-check   # vérification TypeScript
```

---

*L'ancien template statique est conservé dans `legacy-template/` (non utilisé). Vous pouvez le supprimer.*
# Portfolio
