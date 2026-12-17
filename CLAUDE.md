# CLAUDE.md

Ce fichier fournit des indications à Claude Code (claude.ai/code) pour travailler sur le code de ce dépôt.

## Présentation du projet

**Sur le chemin du Dev** — site statique d'apprentissage du développement web, déployé sur Hostinger sous `public_html/zeroadev/`. Aucune dépendance serveur, aucun build, HTML/CSS/JS vanilla uniquement. Toutes les données sont stockées dans `localStorage` (clé unique `surlchemin.progression`).

## Langue

Réponds toujours en français, y compris pour les messages d'erreur, les explications et les commentaires de code. Si un outil retourne du texte en anglais, traduis-le dans ta réponse.

## Contraintes du projet

- **Lecture seule pour les audits** : ne modifier aucun fichier sans validation explicite de l'utilisateur.
- **Afficher le diff avant application** de toute modification.
- **Pas de dépendances serveur** : site statique déployé sur Hostinger sous `public_html/zeroadev/`.
- **Pas de build** : aucun `npm install`, `vite build`, webpack ou bundler. HTML/CSS/JS vanilla uniquement.
- **Pas de `.htaccess`** : la navigation par onglets n'a pas besoin de réécriture serveur. À ajouter uniquement si le routage passe un jour en `history.pushState`.
- **Aucun secret en dur** : ni mot de passe, ni token, ni clé API dans les fichiers publics.

## Commandes de développement

**Lancer localement (aucun serveur nécessaire) :**

```powershell
# Ouvrir directement dans le navigateur
Start-Process .\index.html

# Ou serveur HTTP simple
python -m http.server 3000
# Puis ouvrir http://localhost:3000
```

**Vérifier la syntaxe JavaScript :**

```powershell
node --check app.js
```

**Tests : aucun test automatisé.** Test manuel uniquement — ouvrir `index.html` dans le navigateur, vérifier la navigation entre les sections, les filtres (analogies, ressources), la persistance des cases cochées et des badges via le localStorage (clé `surlchemin.progression`), et le responsive à 375 px.

**Déploiement Hostinger :** upload des fichiers `index.html`, `app.js`, `styles.css`, `README.md`, `LICENSE` via cPanel File Manager ou FTP vers `public_html/zeroadev/`. Voir `dev/docs/DEPLOY.md`.

## Architecture

**Stack :** HTML + CSS (variables CSS + Tailwind CDN) + JavaScript ES6+ vanilla. Aucun framework, aucun build, aucun backend.

**SPA par onglets** : la navigation se fait par bascule de la classe `.active` sur les sections via `App.showPage(pageId)` (pas d'URL, pas de hash, pas de `pushState`).

**Trois couches :**

1. **`index.html` (1184 lignes)** — Structure, pages, scripts inline, objet `App` avec :
   - `App.showPage(pageId)` — bascule la classe `.active` sur les sections.
   - `App.renderAnalogies()`, `App.renderResources()`, `App.renderProgression()`, `App.renderExercises()`, `App.renderTimelines()` — génèrent le DOM depuis `window.AppData`.
   - `App.filterAnalogies()`, `App.filterResources()` — filtrage inline (niveau + recherche texte).

2. **`app.js` (462 lignes)** — Couche de données et persistance. Définit `ressources`, `analogies`, `parcours`, `badges` et les fonctions de progression (`loadProgression`, `saveProgression`, `toggleCheckbox`, `unlockBadge`, `isBadgeUnlocked`, `resetProgression`, `calculerProgressionDepuisStorage`, etc.), exposées via `window.AppData`. Initialise tout au `DOMContentLoaded` via `initialiserBranchement()`.

3. **`styles.css` (757 lignes)** — Variables CSS sous `:root`, animations, composants, media queries.

**Convention de nommage :** IDs de checkboxes au format `<parcoursId>-<etape>` (ex: `debutant-fetch-api`); clés de parcours `debutant` et `reconversion`; `data-badge` correspondant aux clés de `badges`.

**localStorage :** structure `{ version, checkboxes: { "<id>": true }, badges: { "<id>": { unlocked, unlockedAt } }, lastVisit }`. Anciennes clés `badges` et `progression` supprimées au chargement par `migrerAnciennesCles()`.

## Sections de l'application

`home`, `analogies`, `parcours`, `resources`, `exercices`, `progression`, `parcours-detail-debutant`, `parcours-detail-reconversion`. Vérifier la liste réelle avec `grep -oE 'id="[^"]+"' index.html | sort -u`.

## Fichiers et rôles

| Fichier | Rôle |
|---|---|
| `index.html` | Structure, pages, scripts inline, objet `App` |
| `app.js` | Données (ressources, analogies, parcours, badges) + persistance localStorage |
| `styles.css` | Styles, variables CSS, animations, responsive |
| `README.md` | Présentation publique du projet (licence MIT, voir fichier LICENSE, ligne 225) |
| `LICENSE` | Licence MIT (copyright 2025), présent à la racine |
| `dev/docs/DEPLOY.md` | Guide de déploiement Hostinger |
| `dev/docs/PROJECT.md` | État technique interne et avancement des chantiers |
| `dev/docs/HANDOFF.md` | Brief de reprise après pause |
| `dev/docs/TODO.md` | Checklist des tâches par chantier |
| `dev/docs/DOCUMENTATION.md` | Convention de maintenance de la documentation |
| `.memory/instructions.md` | Règles impératives (auditer avant modification, un fichier à la fois, dates YYYY-MM-DD, etc.) |
| `.memory/quirks.md` | Pièges connus du projet |
| `.memory/security.md` | Règles de sécurité spécifiques |
| `.memory/decisions.md` | Historique des décisions structurantes avec preuve fichier:ligne |
| `.memory/preferences.md` | Préférences de style |

## Règles mémoire du projet

- Auditer avant toute modification ; signaler les incohérences avant de coder.
- Modifier un fichier à la fois ; ne pas toucher aux fichiers hors périmètre de l'étape.
- Tester après chaque modification : `node --check app.js`, console navigateur, comportement visuel.
- Documenter les décisions structurantes dans `.memory/decisions.md` (date + décision + justification + preuve fichier:ligne).
- Ne jamais inventer d'URL, de date, de clé ou de donnée inexistante ; écrire `À documenter` quand une information manque.
- Noms de fonctions et de variables en anglais dans le code ; documentation du projet en français.

## Chiffres exacts (vérifiés)

- `index.html` : 1184 lignes
- `app.js` : 462 lignes
- `styles.css` : 757 lignes

## CDN (vérifiés dans index.html)

- Google Fonts : ligne 10 (preconnect) et ligne 12 (feuille de styles)
- Font Awesome : ligne 15 (`https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`)
- Tailwind CSS : ligne 14 (`<script src="https://cdn.tailwindcss.com"></script>`)
- Google Fonts est aussi importé en doublon dans `styles.css` (ligne 2)

## Pièges connus (uniquement ceux vérifiés)

- Quatre cartes de badges utilisent encore `class="earned"` en dur dans `index.html`.
- `styles.css` charge Google Fonts en doublon de `index.html` (ligne 2 de styles.css vs lignes 10 et 12 de index.html).
- Seuls deux compteurs sur huit sont dynamiques (`compteur-general-pct/bar` et `compteur-js-pct/bar`) ; les compteurs Exercices et Ressources sont statiques.
- Les labels des trois checkboxes doivent être synchronisés avec leur état au chargement (`mettreAJourLabel` doit être appelé depuis `restaurerCheckboxes`).

Il n'existe pas de configuration Cursor, Copilot (héritage minimal), Codex ou Gemini à importer pour ce dépôt.
