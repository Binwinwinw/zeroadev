# Quirks

- Le projet est statique: index.html peut être ouvert directement via file:///, sans serveur ni backend, selon CLAUDE.md.
- app.js contient les données et la persistance, mais une partie du rendu reste codée en dur dans index.html.
- Trois fonctions inline utilisent encore l'ancien stockage localStorage: debloquerBadge(), sauvegarderProgression() et chargerProgression(), dans index.html.
- debutantComplet existait comme clé avant le renommage en debutant dans app.js:161. Toute occurrence résiduelle est une incohérence.
- Quatre cartes badges utilisent encore class="earned" en dur dans index.html:1617-1640.
- Aucun data-badge n'est présent sur les cartes; il reste prévu pour l'étape 3b.
- Tailwind est chargé depuis le CDN dans index.html:14 et génère un avertissement de production.
- Le dossier de travail réel est d:\Hostinger\public_html\zeroadev sous Windows.
- Certaines commandes rtk wc ou git hors dépôt peuvent échouer; préférer Get-ChildItem et Get-Content.
- LICENSE indique Copyright (c) 2025; cette date correspond à l'initiation du projet.
- PROJECT.md est maintenant à la racine du projet; dev/docs/ contient aussi DEPLOY.md, DOCUMENTATION.md et PROJECT.md historique.
- Les labels des trois checkboxes doivent être synchronisés avec leur état au chargement. Restaurer seulement checkbox.checked laisse les labels gris; mettreAJourLabel doit être appelé depuis restaurerCheckboxes.
- Les conditions des six badges sont textuelles dans app.js et seules les deux cases API peuvent être reliées à maitre-apis; les cinq autres badges attendent des checkboxes dédiées.
- Huit compteurs existent dans index.html. Seuls compteur-general-pct/bar et compteur-js-pct/bar sont dynamiques; les compteurs Exercices 60/35/20 et Ressources 40/25/10 restent statiques.
