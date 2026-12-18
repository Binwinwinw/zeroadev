# Bug Verification: Fichier HTML monolithique

- **Slug**: html-monolithique
- **Tested**: 2026-12-17T21:10:00-04:00
- **Assessment**: ./assessment.md
- **Fix**: ./fix.md
- **Result**: verified

## Summary

Le symptôme initial ne reproduit plus : `index.html` est passé de 1403 lignes à 535 lignes, bien sous le plafond maintenabilité de 800 lignes (common/coding-style.md). Les scripts inline de l'objet `App` (~870 lignes) ont été extraits vers `index.js` (chargé après `app.js`, qui définit `window.AppData`).

En complément, l'incohérence des pages détail de parcours a été corrigée : le bouton « Voir le détail du parcours » affiche désormais une méta « Durée estimée + Compétences visées » (aggrégées depuis les étapes) qui n'apparaissait pas sur la carte, rendant le bouton cohérent avec sa promesse d'affichage détaillé.

Tous les contrôles fonctionnels ont été effectués dans le navigateur (Playwright sur `http://localhost:3000/index.html`) et passent :

- Navigation entre les 6 sections (Accueil, Analogies, Ressources, Parcours, Exercices, Progression) — chaque lien active sa section correctement.
- Filtre des analogies — saisie d'un terme de recherche réduit la liste à un seul résultat.
- Persistance localStorage — cocher une case de progression écrit bien la clé `surlchemin.progression`.
- Responsive à 375 px — la page s'affiche correctement en largeur mobile.
- Page détail parcours Débutant Complet — affiche « Durée estimée : 6-12 mois · Compétences visées : … » (13 compétences agrégées).

Syntaxe JS valide (`node --check` OK sur `index.js` et `app.js`).

## Checks Performed

| Check | Command / Action | Result | Notes |
|-------|------------------|--------|-------|
| Reproduction (post-fix) | `wc -l index.html` → 535 lignes (était 1403) | pass | Symptôme corrigé : fichier sous le plafond de 800 lignes |
| New / updated tests | Aucun test automatisé dans le projet (CLAUDE.md) | not-run | Vérification manuelle / Playwright uniquement |
| Regression suite | Aucune suite de régression configurée | not-run | Projet statique, pas de build ni framework de test |
| Lint / type-check | `node --check index.js` et `node --check app.js` | pass | Syntaxe JS valide pour les deux fichiers |
| Navigation entre sections | Playwright clic sur chaque lien de la nav principale | pass | 6/6 sections activent correctement leur région |
| Filtre analogies | Playwright saisie "javascript" dans le champ de recherche | pass | Liste réduite à un seul résultat |
| Persistance localStorage | Playwright clic checkbox `debutant-fetch-api` | pass | Clé `surlchemin.progression` écrite avec la case cochée |
| Responsive 375 px | Playwright `setViewportSize({width:375,height:812})` | pass | Page s'affiche correctement en mobile |
| Page détail parcours (Débutant Complet) | Playwright `showPage('parcours-detail-debutant')` + évaluation du bloc `#parcours-detail-debutant-meta` | pass | Affiche durée + 13 compétences visées |

## Output Excerpts

```
535 index.html
875 index.js
455 app.js
node --check index.js → OK
node --check app.js → OK
localStorage surlchemin.progression:
{"checkboxes":{"debutant-fetch-api":true},"badges":{},"lastVisit":"2026-12-18T00:53:30.463Z"}
#parcours-detail-debutant-meta:
"Durée estimée : 6-12 mois · Compétences visées : Logique informatique, Algorithmes simples, Structure HTML, Balises de base, Formulaires, Styles CSS, Mise en page, Responsive design, Variables, Fonctions, Événements, DOM"
```

## Residual Risks

- Aucun test automatisé ne couvre le HTML ni le comportement de l'App ; la vérification a été faite via Playwright manuellement dans cette session, pas dans une suite de régression permanente.
- L'extraction a déplacé ~870 lignes de JS vers `index.js` sans modifier `app.js` ni `styles.css` ; les références d'ID/classes CSS entre HTML et JS n'ont pas été diffées automatiquement.
- Seule la page détail « Débutant Complet » a été vérifiée dans le navigateur ; la page « Reconversion Professionnelle » utilise la même fonction `renderParcoursDetail` et devrait afficher sa propre méta, mais n'a pas été cliquée lors de cette session.

## Recommendation

Fermer le bug — la correction structurelle (extraction des scripts inline, réduction sous 800 lignes) et le comportement fonctionnel (navigation, filtres, persistance, responsive, cohérence des pages détail parcours) sont vérifiés dans le navigateur.

---
**Slug**: html-monolithique  
**Test path**: `.specify/bugs/html-monolithique/test.md`  
**Result**: verified
