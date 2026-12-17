# PROJECT.md — Documentation technique interne

> Document de travail pour le développement. Voir README.md pour la présentation publique du projet.
> Dernière mise à jour : 2026-12-13

## 1. Vue d'ensemble

Site statique d'apprentissage du développement web.

- Stack : HTML + CSS (Tailwind CDN) + JS vanilla
- Pas de build, pas de framework, pas de backend
- Données : localStorage uniquement
- Hébergement prévu : Hostinger (public_html/zeroadev)

## 2. Arborescence

- `app.js` — Données, parcours, badges et fonctions de persistance — 405 lignes
- `index.html` — Structure HTML, pages, scripts inline et interface — 2171 lignes
- `styles.css` — Styles CSS, composants et responsive — 574 lignes
- `README.md` — Présentation publique du projet — 246 lignes
- `DEPLOY.md` — Guide de déploiement — 252 lignes
- `CLAUDE.md` — Instructions internes au dépôt — 167 lignes
- `LICENSE` — Licence MIT — 21 lignes
- `PROJECT.md` — Documentation technique interne — ce fichier
- `.github/copilot-instructions.md` — Instructions Copilot — 7 lignes
- `.memory/decisions.md` — Mémoire du projet — 4 lignes
- `.memory/instructions.md` — Mémoire du projet — 4 lignes
- `.memory/preferences.md` — Mémoire du projet — 4 lignes
- `.memory/quirks.md` — Mémoire du projet — 4 lignes
- `.memory/security.md` — Mémoire du projet — 4 lignes
- `.windsurf/rules/claude-mem-context.md` — Règles de contexte — 35 lignes

## 3. Architecture JavaScript (app.js)

### Constantes

- `STORAGE_KEY = 'surlchemin.progression'`
- `STORAGE_VERSION = 1`

### Données exposées dans window.AppData

- `ressources` : `{ moocs, documentation, youtube }`
- `analogies` : `{ html, css, javascript, variables, fonctions }`
- `parcours` : `{ debutant, reconversion }`
- `badges` : `{ premiere-balise, artiste-css, ninja-javascript, responsive-master, maitre-apis, deployeur-pro }`

### Fonctions exportées dans window.AppData

- `obtenirRessourcesParNiveau(niveau)` — Filtre les MOOCs selon un niveau.
- `obtenirAnalogiePourConcept(concept)` — Retourne une analogie pour un concept ou `null`.
- `calculerProgressionParcours(parcoursId, etapesCompletes)` — Calcule un pourcentage à partir du nombre d'étapes complétées.
- `calculerProgressionDepuisStorage(parcoursId)` — Calcule la progression à partir des cases cochées enregistrées dans localStorage.
- `loadProgression()` — Charge localStorage et retourne la structure valide ou la structure par défaut.
- `saveProgression(data)` — Met à jour `lastVisit` et sauvegarde l'objet complet dans localStorage.
- `toggleCheckbox(id, checked)` — Met à jour une case cochée puis sauvegarde la progression.
- `unlockBadge(id)` — Débloque un badge et ajoute un timestamp ISO.
- `isBadgeUnlocked(id)` — Vérifie si un badge est déverrouillé.
- `resetProgression()` — Supprime la clé `surlchemin.progression`.
- `migrerAnciennesCles()` — Supprime les anciennes clés `badges` et `progression` lorsqu'elles existent.

### Fonctions inline dans index.html (NON exportées)

Ces fonctions sont définies dans les scripts inline de `index.html`. Elles ne sont pas dans `app.js` et ne sont pas exposées dans `window.AppData`.

- `showPage(pageId)` — Affiche une page et initialise son comportement éventuel.
- `initializePage(pageId)` — Initialise la page demandée.
- `filtrerAnalogies(niveau)` — Filtre les cartes d'analogies par niveau.
- `rechercherAnalogies()` — Filtre les analogies selon le texte saisi.
- `filtrerRessources(type)` — Affiche les sections de ressources selon leur type.
- `filtrerRessourcesNiveau(niveau)` — Filtre les cartes de ressources par niveau.
- `rechercherRessources()` — Filtre les cartes de ressources selon le texte saisi.
- `initializeAnalogiesPage()` — Anime l'apparition des cartes d'analogies.
- `initializeResourcesPage()` — Initialise la page Ressources.
- `initializeProgressionPage()` — Anime les barres et statistiques de progression.
- `animateStats()` — Lance l'animation des compteurs de progression.
- `animateNumber(element, target, suffix)` — Anime un compteur jusqu'à sa valeur cible.
- `debloquerBadge(badgeId)` — Affiche un badge comme déverrouillé et utilise l'ancien stockage `badges`.
- `showBadgeNotification(badgeId)` — Affiche une notification temporaire de badge.
- `sauvegarderProgression(type, valeur)` — Utilise l'ancien stockage `progression` pour une valeur simple.
- `chargerProgression()` — Lit l'ancien objet localStorage `progression`.
- `toggleSection(id)` — Ouvre ou ferme une section déroulante et mémorise son état.
- `partager(titre, url)` — Partage une section via l'API Web Share ou le presse-papiers.

Note : cette séparation est temporaire. La migration progressive (Chantier 5) prévoit de déplacer ces fonctions dans `app.js`.

## 4. Convention de nommage

### IDs de checkboxes

Format : `<parcoursId>-<etape>`

Exemples actuels :

- `debutant-fetch-api`
- `debutant-mini-projet-api`
- `debutant-promises`

### data-badge (à venir)

Format : `<badge-id>`, correspondant à une clé de l'objet `badges`.

Valeurs :

- `premiere-balise`
- `artiste-css`
- `ninja-javascript`
- `responsive-master`
- `maitre-apis`
- `deployeur-pro`

### Clés de parcours

- `debutant`
- `reconversion`

## 5. Structure localStorage

Clé unique : `surlchemin.progression`

Format JSON :

```json
{
  "version": 1,
  "checkboxes": { "<id>": true },
  "badges": {
    "<id>": {
      "unlocked": true,
      "unlockedAt": "ISO"
    }
  },
  "lastVisit": "ISO"
}
```

Valeurs par défaut :

```json
{
  "version": 1,
  "checkboxes": {},
  "badges": {},
  "lastVisit": null
}
```

Anciennes clés supprimées au chargement : `badges`, `progression`

## 6. État d'avancement

### ✅ Terminé

- Chantier 1 : Nettoyage des liens `href="#"`, ajout de la licence, ajustements README
- Chantier 2 étape 1 : Audit de l'état de l'application
- Chantier 2 étape 2 : Fonctions de persistance localStorage dans app.js
- Chantier 2 étape 3a : Ajout des IDs sur les 3 checkboxes
- Chantier 2 étape 3b : Ajout de `data-badge` sur les 6 cartes
- Chantier 2 étape 3c : Retrait de `class="earned"` en dur fusionné avec 3b
- Chantier 2 étape 3b-bis : Harmonisation des statuts des badges
- Chantier 2 étape 3d : Ajout du bouton « Réinitialiser ma progression »
- Chantier 2 étape 3e-1a : IDs sur les compteurs général et JavaScript
- Chantier 2 étape 3e-1b : Fonctions de restauration au chargement

### 🔄 En cours

- Chantier 2 étape 3e-2 : Bug des labels au chargement à corriger
- Chantier 2 étape 3e-3 : Déblocage automatique de maitre-apis

### ⏳ À faire

- Chantier 2 étape 3f : Test complet du Chantier 2
- Chantier 3 : Contenu réel de la page Communauté
- Chantier 4 : Mentions légales, RGPD et SEO
- Chantier 5 : Documentation et migration progressive de app.js

### 🚫 Hors scope (plus tard)

- Refactorisation complète vers génération HTML dynamique
- Build Tailwind local remplaçant le CDN
- PWA réelle avec manifeste et service worker
- Backend ou comptes utilisateurs

## 7. Tests manuels

### Avant commit ou déploiement

- Ouvrir `index.html` dans le navigateur.
- Vérifier la console DevTools sans erreur rouge.
- Tester la navigation entre les pages.
- Tester les filtres des analogies et des ressources.
- Cocher une case, recharger la page avec F5 et vérifier sa persistance.
- Tester la réinitialisation de la progression.
- Vérifier le responsive à 375 px.

### Debug localStorage

- Ouvrir DevTools.
- Aller dans Application puis Local Storage.
- Vérifier la clé `surlchemin.progression`.
- Vérifier `checkboxes`, `badges`, `lastVisit` et `version`.

## 8. Historique des décisions

- 2026-12-13 (Chantier 2, étape 2) : Renommage `debutantComplet` vers `debutant` pour cohérence avec la convention.
- 2026-12-13 (Chantier 2, étape 3a) : Utilisation de `<label for="...">` plutôt que `<span>` pour les objectifs accessibles.
- 2026-12-13 (Chantier 2, étape 2) : Tous les badges démarrent non déverrouillés.
- 2026-12-13 (Chantier 2, étape 2) : Suppression des anciennes clés `badges` et `progression` sans migration.
- 2026-12-13 (Chantier 2, étape 2) : Convention d'ID `<parcoursId>-<etape>`.
- 2026-12-13 (Chantier 1) : Retrait de « PWA Ready » du README, aucune PWA réelle n'étant présente.

## 9. Points ouverts / dette technique

- Tailwind CDN en production : warning console actuellement constaté.
- app.js n'est pas encore branché sur l'affichage HTML des badges et cases.
- Quatre cartes de badges utilisent encore `class="earned"` en dur.
- La page Communauté reste à compléter avec du contenu réel.
- Les mentions légales et informations RGPD restent à documenter.
- Copyright `LICENSE` à mettre à jour quand on passera en 2027 (actuellement 2025).
- BUG identifié : les labels ne sont pas barrés/verts après F5; corriger dans restaurerCheckboxes en appelant mettreAJourLabel.
- Les trois checkboxes actuelles ne permettent de débloquer que maitre-apis; les cinq autres badges attendent des checkboxes dédiées.
- Seuls deux compteurs sur huit sont dynamiques: compteur-general-pct/bar et compteur-js-pct/bar. Les six autres restent statiques (Exercices 60/35/20%, Ressources 40/25/10%).
