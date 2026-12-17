# Bug Assessment: Fichier HTML monolithique (1403 lignes)

- **Slug**: html-monolithique (auto-généré)
- **Created**: 2026-12-17
- **Source**: pasted text (DESIGN_AUDIT.md — Problèmes Majeurs / Code & Architecture)
- **Verdict**: valid
- **Severity**: medium

## Report (verbatim or summarized)

Extrait de DESIGN_AUDIT.md :

> ### 1. Fichier HTML Monolithique (2176 lignes)
> - **800+ lignes** = plafond maintenabilité dépassé (common/coding-style.md)
> - Tout le contenu en dur dans HTML au lieu d'être généré depuis `app.js`
> - Scripts inline (300+ lignes) mélangés au HTML

Le fichier `index.html` actuel fait 1403 lignes (vérifié par `wc -l`), dépassant le soft ceiling de 800 lignes défini dans `common/coding-style.md`. La structure, les scripts inline et le contenu sont tous dans un seul fichier, ce qui nuit à la lisibilité, au test unitaire et à la maintenance.

## Symptom

Le fichier `index.html` concentre tout le HTML, les scripts inline et le contenu de l'application sur 1403 lignes. Tout changement nécessite de naviguer dans ce fichier unique, augmentant le risque de régression et rendant le code difficile à maintenir et à tester.

## Reproduction

1. Ouvrir `index.html` dans un éditeur
2. Constater que le fichier fait 1403 lignes
3. Constater que les scripts inline, le contenu des sections et la logique d'application sont tous mélangés dans ce même fichier

[NEEDS CLARIFICATION: aucun test automatisé ne couvre actuellement le HTML (CLAUDE.md:41)]

## Suspected Code Paths

- `index.html` : 1403 lignes, contient structure HTML + scripts inline `App` + contenu en dur (analogies, ressources, parcours, badges)
- `styles.css` : 850 lignes, contient les styles et tokens CSS
- `app.js` : 455 lignes, contient les données et persistance, bien séparé

Le HTML est le seul fichier dépassant le soft ceiling de 800 lignes.

## Root Cause Hypothesis

Le projet a commencé comme un petit fichier statique unique et a grandi sans extraction vers des partials ou des modules. La séparation `index.html` / `app.js` / `styles.css` existe, mais `index.html` a absorbé tout le contenu généré côté client (scripts inline de 300+ lignes, contenu des sections).

Confiance: high (basé sur `wc -l` et lecture du fichier).

## Proposed Remediation

**Preferred**: Extraire le contenu généré dynamiquement et les scripts inline de `index.html` vers des fichiers dédiés, en conservant la séparation actuelle (HTML pour la structure, `app.js` pour les données/logique, `styles.css` pour les styles). Priorité : sortir les scripts inline de l'HTML vers `app.js` ou un fichier JS dédié, puis extraire le contenu statique des sections en partials ou templates.

**Alternatives** (optionnel):
- Générer tout le contenu des sections depuis `app.js` via `window.AppData` (déjà partiellement fait pour analogies et ressources)
- Créer un fichier `index.js` dédié pour les scripts inline `App`

**Files likely to change**:
- `index.html` (réduction des scripts inline et contenu en dur)
- `app.js` ou nouveau fichier `index.js` (accueil des scripts extraits)

**Tests to add or update**:
- `node --check app.js` pour vérifier la syntaxe JS après extraction
- Test manuel : ouvrir `index.html` dans le navigateur, vérifier navigation entre sections, filtres, persistance localStorage, responsive à 375px

## Risks & Considerations

- Risque de casser des références d'ID ou de classes CSS lors de l'extraction
- Les scripts inline peuvent dépendre de l'ordre de chargement dans le HTML
- Aucun test automatisé n'existe ; la vérification est manuelle uniquement (CLAUDE.md:41)
- Le projet est statique, déployé sur Hostinger — pas de build, donc l'extraction doit rester simple (pas de bundler)

## Open Questions

- [NEEDS CLARIFICATION: Quel niveau de granularité pour l'extraction ? Un seul fichier `index.js` pour les scripts, ou séparation par fonctionnalité ?]
- [NEEDS CLARIFICATION: Les partials HTML doivent-ils être des fichiers séparés ou générés depuis JS ?]

## Extension Hooks

Aucun hook `before_bug_assess` n'est enregistré dans `.specify/extensions.yml`.

---

**Slug**: html-monolithique  
**Assessment path**: `.specify/bugs/html-monolithique/assessment.md`  
**Verdict**: valid  
**Severity**: medium  
**Next suggested step**: `/speckit-bug-fix slug=html-monolithique`
