# Portfolio — Benicio ALLAGLO

Plateforme portfolio premium, **bilingue (FR/EN)** et **thème clair/sombre**, construite avec **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** et une **animation 3D légère** (React Three Fiber). Les projets se **synchronisent automatiquement depuis GitHub** et sont catégorisés par technologie, domaine et type.

**Auteur :** Benicio ALLAGLO — Développeur Full-Stack Web & Mobile · Lomé, Togo
**GitHub :** [codingtaker](https://github.com/codingtaker) · **Licence :** MIT

---

## ✨ Fonctionnalités

- **Synchro GitHub automatique** — chaque dépôt public apparaît seul dans l'onglet Projets (build + revalidation horaire).
- **Catégorisation & filtres** — filtres dynamiques par **technologie**, **domaine** et **type de projet**, dérivés du langage et des *topics* GitHub.
- **Projets manuels & épinglage** — ajout de réalisations hors GitHub (ex. assistants vocaux Vapi) et ordre d'affichage contrôlé (`order`).
- **Bilingue FR / EN** — bouton de langue dans la navbar ; tout le contenu et l'interface sont traduits ; `<html lang>` s'adapte ; choix mémorisé.
- **Thème clair / sombre** — bouton dans la navbar, palette en variables CSS, sans flash au chargement (anti-FOUC), choix mémorisé.
- **Hero 3D** — anneau 3D décoratif qui encadre la photo de profil, chargé dynamiquement, désactivé sur mobile et pour `prefers-reduced-motion`.
- **Contact direct** — email + bouton **WhatsApp** (`wa.me`) + liens LinkedIn / X / GitHub.
- **SEO complet** — metadata, Open Graph, Twitter Cards, JSON-LD, `sitemap.xml`, `robots.txt`, favicon dédié.
- **Performance** — Server Components, ISR, images optimisées, code-splitting.

## 🧱 Stack technique

Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · React Three Fiber (three.js) · lucide-react · Déploiement Vercel.

## 🚀 Démarrage

```bash
npm install
cp .env.example .env.local   # puis éditez .env.local
npm run dev                  # http://localhost:3000
```

## 🔧 Variables d'environnement (`.env.local`)

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_GITHUB_USERNAME` | **Obligatoire.** Pseudo GitHub → source des projets (`codingtaker`). |
| `GITHUB_TOKEN` | Optionnel. Token GitHub (repos publics, sans scope) pour passer la limite d'API de 60 à 5000 req/h au build. |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (SEO, sitemap, OG). |
| `REVALIDATE_SECRET` | Secret qui protège `/api/revalidate`. |

## ✏️ Personnalisation

Tout le contenu vit dans `src/data/` (bilingue : chaque texte traduit est un objet `{ fr, en }`) :

1. **`src/data/profile.ts`** — identité, rôle, pitch, à-propos, stats, services.
2. **`src/data/skills.ts`** — compétences par catégorie (sans niveaux).
3. **`src/data/experience.ts`** — expériences, formation, certifications.
4. **`src/data/social.ts`** — GitHub, LinkedIn, X, WhatsApp, email.
5. **`src/data/projects-overrides.ts`** — peaufiner un dépôt GitHub (titre, description, `featured`, `order`, domaine/type, `liveUrl`, `hidden`).
6. **`src/data/manual-projects.ts`** — projets **hors GitHub** (démo uniquement).
7. **`src/i18n/ui.ts`** — libellés de l'interface (navigation, boutons, titres de sections).

Médias : **photo** → `public/assets/images/my-profil.png` · **icône du site** → `public/assets/images/my-icon.png` · **CV** → `public/cv.pdf` (+ `public/cv-en.pdf`).

## 🌍 Langue & thème

Gérés par un contexte client léger (`src/context/AppContext.tsx`), persistés dans le `localStorage`, sans dépendance externe. Les toggles sont dans la navbar. La palette du thème est définie en variables CSS dans `src/app/globals.css` (`:root` = sombre, `:root.light` = clair).

## 🔄 Synchro GitHub & catégorisation

- Au **build** et toutes les **heures** (ISR `revalidate: 3600`), le site récupère les dépôts via l'API GitHub, exclut les forks/archivés, catégorise (langage + *topics*) puis trie : **vedettes → ordre (`order`) → étoiles → récence**.
- Sur Vercel, chaque **push** redéploie aussi le site → projets à jour.
- Rafraîchissement **instantané** sans redéploiement via `.github/workflows/revalidate.yml` (appelle `/api/revalidate`). Ajoutez les secrets `SITE_URL` et `REVALIDATE_SECRET` au dépôt.
- Pour affiner le classement, ajoutez des **topics** sur vos dépôts — voir **[`GITHUB_TOPICS.md`](./GITHUB_TOPICS.md)**. Descriptions prêtes : **[`PROJECT_DESCRIPTIONS.md`](./PROJECT_DESCRIPTIONS.md)**.

## ☁️ Déploiement sur Vercel

1. Poussez ce dossier sur un dépôt GitHub.
2. Sur [vercel.com](https://vercel.com) → **Add New → Project** → importez le dépôt (framework détecté : Next.js).
3. Ajoutez les variables d'environnement :
   - `NEXT_PUBLIC_GITHUB_USERNAME=codingtaker`
   - `NEXT_PUBLIC_SITE_URL=https://votre-domaine.vercel.app`
   - `REVALIDATE_SECRET=<chaîne aléatoire>` (ex. `openssl rand -hex 16`)
   - `GITHUB_TOKEN=<optionnel>`
4. **Deploy**. Chaque push redéploie automatiquement.
5. *(Optionnel)* Ajoutez les secrets `SITE_URL` et `REVALIDATE_SECRET` au dépôt GitHub pour activer le rafraîchissement instantané.

## 🗂️ Structure

```
src/
├── app/                # routes, layout, SEO, /api/revalidate
├── components/
│   ├── layout/         # Navbar, Footer
│   ├── sections/       # Hero (+3D), About, Skills, Experience, Projects, Contact
│   ├── projects/       # ProjectCard, ProjectGrid, ProjectsView (filtres)
│   └── ui/             # SectionReveal, SectionHeading, Toggles, icônes
├── context/            # AppContext (langue + thème)
├── i18n/               # config, dictionnaire UI, helpers
├── features/projects/  # service GitHub + catégorisation (logique métier)
├── data/               # ← CONTENU bilingue (profil, skills, expérience, projets)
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

## 📄 Licence

Distribué sous licence **MIT** — voir [`LICENSE`](./LICENSE). Libre d'utilisation, modification et redistribution, y compris à des fins commerciales, en conservant l'avis de copyright.

---

*L'ancien template statique est conservé dans `legacy-template/` (non utilisé) et peut être supprimé.*
