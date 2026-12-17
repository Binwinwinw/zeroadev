# TODO.md — Tâches à faire

> Checklist actionnable. Voir PROJECT.md pour l'état d'avancement global.
> Dernière mise à jour : 2026-12-14

## En cours

- [ ] Chantier 2, étape 3e-3 : déblocage automatique de maitre-apis
      (audit prêt, code à écrire)
- [ ] Chantier 2, étape 3f : test complet du Chantier 2

## À faire — Chantier 2 (persistance localStorage)

- [ ] Étape 3c : retirer class="earned" en dur des 4 cartes
      (Première Balise, Artiste CSS, Ninja JavaScript, Responsive Master)
- [ ] Étape 3d : ajouter le bouton "Réinitialiser ma progression"
      (emplacement : après section motivation, avant </main> ligne ~1728)
- [ ] Étape 3e : script de branchement DOM
      (restauration au chargement, listeners sur checkboxes et badges)
- [ ] Étape 3f : test visuel complet
      (F5 persistance, badges, reset)

## À faire — Chantier 3 (page Communauté)

- [ ] Remplir la page Communauté avec du contenu réel
- [ ] Réactiver les boutons désactivés (Voir le calendrier,
      Rejoindre la discussion) une fois les URLs disponibles

## À faire — Chantier 4 (légal + SEO)

- [ ] Créer mentions légales (identité éditeur, hébergeur Hostinger)
- [ ] Créer politique de confidentialité (RGPD)
- [ ] Ajouter favicon réel (PNG 32x32 + SVG)
- [ ] Ajouter meta OG + Twitter Cards sur chaque page
- [ ] Ajouter canonical URL
- [ ] Créer robots.txt
- [ ] Créer sitemap.xml
- [ ] Ajouter liens mentions/confidentialité dans le footer
- [ ] Prévoir bandeau cookies si analytics ajoutés

## À faire — Chantier 5 (dette technique app.js)

- [ ] Documenter app.js (rôle exact, ce qui est branché vs pas)
- [ ] Migrer progressivement les sections HTML en dur vers app.js
      (commencer par la section Ressources)
- [ ] Refactoriser ou supprimer les 3 fonctions inline legacy :
      debloquerBadge(), sauvegarderProgression(), chargerProgression()
- [ ] Migrer Tailwind CDN → build local (post-déploiement)
- [ ] Envisager PWA réelle (manifest + service worker) si pertinent
- [ ] Mettre à jour copyright LICENSE en 2025-2026 ou 2025-2027

## À faire — Après déploiement

- [ ] Tester le site sur Hostinger
- [ ] Configurer analytics (avec bandeau RGPD si nécessaire)
- [ ] Créer contenu réseaux sociaux (si pertinent)

## Fait récemment (pour historique)

- [x] Chantier 1 : nettoyage liens href="#", LICENSE, README
- [x] Chantier 2 étape 1 : audit app.js
- [x] Chantier 2 étape 2 : fonctions persistance localStorage
- [x] Chantier 2 étape 3a : IDs sur les 3 checkboxes
- [x] Documentation complète :
      .memory/*.md (5 fichiers), PROJECT.md, DEPLOY.md,
      DOCUMENTATION.md, TODO.md
- [x] Étape 3b : data-badge sur les 6 cartes
- [x] Étape 3c : retirer class="earned" en dur
- [x] Étape 3b-bis : harmoniser les statuts des badges (textes + classes)
- [x] Étape 3d : bouton "Réinitialiser ma progression"
- [x] Étape 3e-1a : IDs sur les compteurs (compteur-general-pct, etc.)
- [x] Étape 3e-1b : fonctions de restauration au chargement
- [x] Étape 3e-2 : listeners sur les checkboxes (avec 1 bug à corriger)
