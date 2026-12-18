# Decisions

- 2025 (initiation du projet) — Créer LICENSE MIT avec copyright 2025. Convention : étendre la mention en 2025-2026 ou 2025-2027 lors d'une mise à jour du projet. Preuve : LICENSE créée en 2025 dans l'historique du projet.
- 2026-12-13 (Chantier 1) — Supprimer les liens href="#" factices. Justification : supprimer les destinations sans destination réelle. Preuve : 13 liens actifs recensés dans l'audit de index.html.
- 2026-12-13 (Chantier 1) — Retirer « PWA Ready » du README. Justification : aucune PWA réelle n'existait. Preuve : aucune mention manifeste, aucun service worker dans l'arborescence.
- 2026-12-13 (Chantier 2, étape 2) — Renommer debutantComplet vers debutant. Justification : cohérence avec la convention `<parcoursId>-<etape>`. Preuve : app.js:161.
- 2026-12-13 (Chantier 2, étape 2) — Supprimer les anciennes clés localStorage badges et progression sans migration. Justification : ces clés contenaient uniquement des données de test ou d'ancienne implémentation. Preuve : migrerAnciennesCles() dans app.js:265.
- 2026-12-13 (Chantier 2, étape 2) — Utiliser la clé unique surlchemin.progression pour la nouvelle structure. Preuve : STORAGE_KEY dans app.js:3.
- 2026-12-13 (Chantier 2, étape 2) — Tous les badges démarrent non déverrouillés. Justification : éviter une progression visuelle factice. Preuve : décision validée avant la modification des cartes HTML.
- 2026-12-13 (Chantier 2, étape 2) — Ajouter les clés responsive-master, maitre-apis et deployeur-pro dans app.js. Justification : elles complètent les six cartes HTML existantes. Preuve : app.js:243-263.
- 2026-12-13 (Chantier 2, étape 3a) — Remplacer les span des objectifs par des label for. Justification : associer correctement le texte aux checkboxes pour l'accessibilité. Preuve : index.html:1670-1679.
- 2026-12-13 — Créer PROJECT.md comme documentation technique interne distincte du README public. Justification : dette documentaire détectée pendant le Chantier 2. Preuve : PROJECT.md créé, 214 lignes lors de sa validation.
- 2026-12-14 (Chantier 2, étape 3e-1a) — Ajouter des IDs sur les compteurs général et JavaScript. Preuve : index.html:1549, index.html:1552, index.html:1573, index.html:1576.
- 2026-12-14 (Chantier 2, étape 3e-1b) — Implémenter restaurerCheckboxes, restaurerBadges, mettreAJourCompteurs et initialiserBranchement avec appel sur DOMContentLoaded. Preuve : fonctions ajoutées dans app.js.
- 2026-12-14 (Chantier 2, étape 3e-2) — Ajouter des listeners change sur les trois checkboxes avec une IIFE pour capturer les IDs et mettreAJourLabel pour le feedback barré + vert. Preuve : app.js:brancherCheckboxes et app.js:mettreAJourLabel.
- 2026-12-14 (Chantier 2, étapes 3e-1b et 3e-2) — Débloquer uniquement maitre-apis pour l'instant; les cinq autres badges attendent des checkboxes dédiées. Preuve : badges premiere-balise/artiste-css/ninja-javascript/responsive-master/deployeur-pro.
- 2026-12-14 (Chantier 2, étape 3e-2) — Garder location.reload() après Reset, sans mise à jour ciblée du DOM. Preuve : bouton Reset dans index.html.
- 2026-12-17 — Enrichir les pages détail de parcours avec la durée estimée et les compétences visées. Justification : le bouton « Voir le détail du parcours » affichait moins d'informations que la carte de parcours (pas de durée, pas de compétences), ce qui rendait le clic incohérent avec sa promesse d'affichage détaillé. Preuve : index.js:597 (renderParcoursDetail), index.html (blocs méta ajoutés aux sections parcours-detail-debutant et parcours-detail-reconversion).
