# HANDOFF.md — État de reprise

> Brief pour reprendre le développement après une pause.
> Dernière mise à jour : 2026-12-14

## Où on en est

Le Chantier 2 est environ à 95 %: la persistance des trois checkboxes, les compteurs, les badges HTML, le bouton Reset et les listeners sont branchés. Il reste à corriger la synchronisation des labels au chargement, implémenter le déblocage automatique de maitre-apis et réaliser le test complet du chantier.

## Ce qui fonctionne aujourd'hui

- Navigation entre les 4 pages
- Filtres analogies et ressources
- Persistance localStorage des 3 checkboxes
- Compteurs de progression général et JavaScript dynamiques
- Bouton Reset fonctionnel
- Feedback visuel des checkboxes au clic (barré + vert)

## Ce qui reste à faire (Chantier 2)

- 3e-2b : corriger le bug des labels au chargement
- 3e-3 : déblocage automatique de maitre-apis
- 3f : test complet

## Prochaine action concrète

Dans app.js, modifier restaurerCheckboxes() pour appeler mettreAJourLabel(ids[i], data.checkboxes[ids[i]] === true) après avoir restauré chaque checkbox. Puis tester F5 avec une case cochée: la case doit rester cochée et son label barré + vert.

## Décisions à ne pas oublier

- Un seul badge débloquable pour l'instant: maitre-apis
- Garder location.reload() après Reset
- Seuls 2 compteurs sur 8 sont dynamiques
- Les 5 autres badges attendent des checkboxes dédiées

## Fichiers modifiés aujourd'hui

- app.js : fonctions de restauration, compteurs et listeners
- index.html : IDs compteurs, bouton Reset, data-badge et statuts

## Tests à faire demain

- Cocher 2 cases → F5 → labels barrés/verts
- Cocher fetch + mini-projet → maitre-apis débloqué
- Reset → tout à zéro
