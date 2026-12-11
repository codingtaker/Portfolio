# Portfolio V2 — Structure à valider

> Objectif : un portfolio **qui ressemble à Benicio** (énergie manga / 3D) mais **plus professionnel**, centré sur les **projets** avant le parcours.
> Sources d'inspiration : 3 visuels (dev 3D orange, « Cyber Bunny » rouge/noir, ambiance orange cinématique) + le composant `OrbitHero` (anneau 3D de cartes).
> Règle : on reprend **l'ambiance** (couleurs, lumière, mise en page) — **aucun personnage existant** n'est reproduit. Le « héros » du site, c'est toi (ta photo).

---

## 1. Direction artistique

| Élément | Choix proposé |
|---|---|
| Ambiance | « Manga × 3D » sobre : fond sombre chaud, lumière orange, panneaux numérotés, détails graphiques discrets |
| Fond (conservé V1) | Sombre `#0A0A0F` avec halos violet/cyan · Clair `#F8F9FC` |
| Accent principal | Orange braise `#FF6B1A` → `#FF9A3D` (CTA, boutons, lueurs, carte active) |
| Accent secondaire (conservé V1) | Dégradé violet `#8B7FFD` → cyan `#22D3EE` (nom, titres en dégradé, badges, hovers) |
| Texte | Clair `#F5F5FA` / gris `#8A8A99` (sombre) · Encre `#11121B` (clair) |
| Titres | Police display condensée (type *Anton* / *Bebas Neue*) en MAJUSCULES |
| Texte courant | *Inter* — Code/tags : *JetBrains Mono* |
| Touches manga | Lignes de vitesse, trame (halftone) légère, numéros « 01 / 02 », texte vertical décoratif (ton prénom en katakana : ベニシオ) |
| Cartes | Coins coupés (style Cyber Bunny) + verre dépoli (glassmorphism, style visuel 1) |
| Thème clair | **Conservé** (fond V1 `#F8F9FC`) — **sombre par défaut** |
| Photo | Ton **avatar 3D** actuel (cohérent avec l'esprit 3D) |

## 2. Architecture de la page (ordre = priorité recruteur)

| # | Section | Contenu | Inspiration |
|---|---|---|---|
| 0 | **Navbar pilule** | Logo `benicio.` · Projets · Compétences · Parcours · Contact · FR/EN · Thème · bouton « Télécharger CV » | Visuel 1 |
| 1 | **Hero Orbit** | Ta photo au centre, **anneau 3D de cartes projets** qui tourne autour, titre « Salut, je suis Benicio — Full-Stack & IA », 2 CTA (Voir mes projets / Me contacter), badges tech flottants sur orbites (Next.js, Python, Flutter, IA) | OrbitHero + visuel 1 |
| 2 | **Bande chiffres** | 18+ projets · 4 expériences · 3+ ans · marquee des technos | — |
| 3 | **Projets vedettes** ⭐ | Carrousel de cartes : carte centrale agrandie + flèches ; **IA·Ideas en premier** ; aperçu, stack, liens démo/GitHub | Visuel 2 (cartes « Buy now ») |
| 4 | **Explorer tous les projets** | Grille filtrable (techno / domaine / type) — synchro GitHub conservée | Visuel 3 (onglets) |
| 5 | **Compétences** | 5 « panneaux de phase » numérotés : IA · Frontend · Backend · Mobile & Data · Outils | Visuel 2 (phases) |
| 6 | **Parcours** | Timeline expérience + formation (placée **après** les projets) | — |
| 7 | **FAQ recruteur** | Accordéon : Disponible ? Remote ? Stack préférée ? Langues ? Freelance ? | Visuel 2 (FAQ) |
| 8 | **Contact + Footer** | Email, WhatsApp, LinkedIn, GitHub ; grand nom en bas + texte vertical | Visuel 2 (footer) |

## 3. Composants (fichiers)

**Nouveaux**
- `components/ui/OrbitHero.tsx` — anneau 3D en **CSS pur** (perspective + rotateY), plus léger que three.js
- `components/sections/FeaturedCarousel.tsx` — carrousel projets vedettes
- `components/sections/StatsMarquee.tsx` — chiffres + défilement des technos
- `components/sections/SkillPanels.tsx` — panneaux de compétences
- `components/sections/Faq.tsx` — FAQ accordéon
- `components/ui/MangaDecor.tsx` — lignes de vitesse, trame, texte vertical
- `components/ui/CutCard.tsx` — carte à coins coupés réutilisable

**Refondus** : Navbar, ProjectCard, ProjectGrid, Experience, Contact, Footer, `globals.css`, `tailwind.config.ts` (nouveaux tokens)

**Conservés tels quels** : synchro GitHub, overrides/projets manuels, i18n FR/EN, thème, SEO, CV selon la langue

**Supprimés** : `Hero3D.tsx` + dépendances three / R3F (remplacées par l'Orbit CSS → bundle plus léger)

## 4. Contenu à fournir de ton côté

- **Captures d'écran** de tes projets phares (IA·Ideas, StartupPitch AI, Chatbot LBS, P2P, Bibliothèque…) — sinon j'utilise l'aperçu Open Graph de GitHub
- Ta **photo détourée** (fond transparent, PNG) pour le hero — sinon on garde `my-profil.png` dans un cercle
- *(Optionnel)* un **témoignage réel** (nom + rôle). On n'invente aucun avis : sans témoignage, la carte affiche des chiffres

## 5. Technique & performance

- Next.js 14, TypeScript, Tailwind, Framer Motion (inchangés)
- Animations respectant `prefers-reduced-motion` ; sur mobile, l'anneau devient un carrousel horizontal
- Cibles : Lighthouse 95+ (perf, a11y, SEO, best practices)

## 6. Versioning Git

- Tag **`v1.0.0`** sur l'état actuel de `main` (le portfolio en ligne)
- Branche **`feature/v2-design`** pour tout le travail V2
- Commits conventionnels par étape (`feat(hero): ...`, `style(theme): ...`, `refactor(projects): ...`)
- À la fin : merge dans `main`, tag **`v2.0.0`**, release GitHub, déploiement Vercel

## 7. Étapes (une validation à chaque étape)

| Étape | Contenu | Livrable |
|---|---|---|
| 0 | **Valider cette structure** | ← on est ici |
| 1 | Setup V2 : tag v1, branche, palette, polices, tokens, thème | Base visuelle |
| 2 | Navbar + Hero Orbit | Premier écran |
| 3 | Projets vedettes + grille | Cœur du site |
| 4 | Compétences + Parcours | — |
| 5 | FAQ + Contact + Footer | Site complet |
| 6 | Responsive, accessibilité, perf, SEO | Version finale |
| 7 | Merge, tag v2.0.0, déploiement | V2 en ligne |
