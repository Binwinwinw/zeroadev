# Bug Fix: Fichier HTML monolithique (html-monolithique)

- **Slug**: html-monolithique
- **Status**: applied
- **Fixed**: 2026-12-17
- **Severity**: medium

## Résumé

Le fichier `index.html` dépassait le soft ceiling de 800 lignes (common/coding-style.md) avec 1403 lignes, mélangeant structure HTML, scripts inline de l'objet `App` (~870 lignes) et contenu en dur.

## Changements appliqués

1. **`index.js` (nouveau, 870 lignes)** — Extraction complète des scripts inline de l'objet `App` depuis `index.html`. Contient : navigation, menu mobile, formulaires newsletter, réinitialisation progression, restauration d'état, `showPage`, `renderAll`, `renderAnalogies`, `renderResources`, `renderExercises`, `renderTimelines`, `renderParcoursDetail`, `renderProgression`, `renderStats`, `renderBadges`, `renderGoals`, `renderActivity`, `updatePathDisplay`, `renderPathTimeline`, `calculatePathProgress`, `loadProgression`, `toggleCheckbox`, `formatDate`, `timeAgo`, `animateOnScroll`.

2. **`index.html` (réduit de 1403 à 533 lignes)** — Le bloc `<script>` inline remplacé par `<script src="index.js"></script>`. L'ordre des scripts est corrigé : `app.js` est chargé **avant** `index.js` car `index.js` dépend de `window.AppData` défini dans `app.js`.

## Syntaxe vérifiée

- `node --check index.js` — PASS
- `node --check app.js` — PASS

## Tests recommandés (manuel, aucun test automatisé)

- Ouvrir `index.html` dans le navigateur
- Vérifier navigation entre les sections (home, analogies, parcours, resources, exercices, progression)
- Vérifier les filtres (analogies, ressources)
- Vérifier persistance des cases cochées et badges via localStorage (clé `surlchemin.progression`)
- Vérifier le responsive à 375 px

## Fichiers modifiés

- `index.html` : modifié (scripts inline remplacés par référence externe)
- `index.js` : ajouté (scripts extraits)

---
**Slug**: html-monolithique  
**Fix path**: `.specify/bugs/html-monolithique/fix.md`  
**Status**: applied  
**Next suggested step**: `/speckit-bug-test slug=html-monolithique`
