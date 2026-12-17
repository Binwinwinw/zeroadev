# Bug Assessment: Esthétique Cyber/Neon Générique

- **Slug**: cyber-neon-design
- **Created**: 2026-12-17
- **Source**: pasted text (DESIGN_AUDIT.md — Problèmes Critiques / Design Slop)
- **Verdict**: valid
- **Severity**: medium

## Report (verbatim or summarized)

Extrait de DESIGN_AUDIT.md :

> ### 1. Esthétique "Cyber/Neon" Générique
> - Gradients partout : `hero-pattern`, `cyber-border`, `cyber-glow`, `bg-gradient-to-r` sur 15+ éléments
> - Glow/neon excessifs : `box-shadow: 0 0 15px rgba(66,153,225,0.7)` répété
> - Gradient text : classe `.neon-text` avec `text-shadow` multi-couches
> - Bordures néon : `border: 1px solid rgba(66,153,225,0.5)` + glow inset
> - Pattern banni : "near-black background with single bright accent" (unslop §Color)

Ce problème est classé dans les "Problèmes Critiques (Design Slop)" de l'audit. Il nuit à la crédibilité du site et à la conversion (hero sans CTA clair, perte visiteurs dans les 3 premières secondes).

## Symptom

Le site affiche une esthétique "cyber/neon" générique avec gradients, glow, néon et texte en dégradé sur de nombreux éléments. Ce pattern banni par les standards de design (unslop) donne l'impression d'un site généré par IA, peu professionnel, et nuit à l'expérience utilisateur et à la conversion.

## Reproduction

1. Ouvrir `index.html` dans un navigateur
2. Observer les sections hero et cartes : présence de gradients, glow/neon et bordures néon
3. Vérifier l'absence de CTA clair et unique dans le hero

[NEEDS CLARIFICATION: navigateur et résolution d'écran utilisés pour le test visuel]

## Suspected Code Paths

- `index.html` — contient les classes `hero-pattern`, `cyber-border`, `cyber-glow`, `bg-gradient-to-r`, `.neon-text` et les bordures néon mentionnées dans l'audit
- `styles.css` — définit les styles CSS associés (variables, box-shadow, border, text-shadow)

[NEEDS CLARIFICATION: numéros de lignes exacts dans index.html et styles.css pour chaque occurrence]

## Root Cause Hypothesis

Le design a été construit avec des composants/templates "tech/futuriste" par défaut (gradients, glow, Orbitron/Inter, poids 700-900) sans direction de design cohérente. La charte visuelle n'a pas été définie avant l'implémentation, ce qui a conduit à l'accumulation de patterns "slop" bannis.

Confiance: medium (basée sur DESIGN_AUDIT.md, non confirmée par une lecture ligne par ligne des fichiers sources).

## Proposed Remediation

**Preferred**: Reprendre la charte visuelle définie dans DESIGN_AUDIT.md (Direction de Redesign) : neutres chauds (papier kraft, encre, bois), un seul accent ("encre bleue" ou "orange outil"), suppression de tous gradients/glows/neon, remplacement des emoji par un jeu d'icônes cohérent, nouvelle typo (1 famille UI + 1 display, pas Orbitron/Inter), échelle de spacing 4px stricte.

**Alternatives** (optionnel):
- Refaire le design section par section en commençant par le hero (impact sur la conversion le plus direct)
- Conserver la structure HTML existante et ne réécrire que styles.css (moindre risque de régression fonctionnelle)

**Files likely to change**:
- `styles.css`
- `index.html` (classes CSS obsolètes à supprimer)

**Tests to add or update**:
- Test visuel manuel : ouvrir `index.html`, vérifier l'absence de gradients/glow/neon
- Vérifier le rendu à 375px (responsive mobile)

## Risks & Considerations

- Risque de régression visuelle si des éléments dépendent des classes néon pour leur lisibilité (contraste)
- Le double chargement Google Fonts (index.html ligne 18 + styles.css ligne 2) devrait être corrigé en même temps
- Quatre cartes de badges utilisent `class="earned"` en dur (index.html:1617-1640) — à traiter dans un autre bug

## Open Questions

- [NEEDS CLARIFICATION: Quelle est la charte visuelle cible exacte (codes couleurs, typo) ? DESIGN_AUDIT.md donne une direction mais pas de valeurs précises.]
- [NEEDS CLARIFICATION: Faut-il traiter le double Google Fonts et les badges en dur dans ce même chantier ou dans des bugs séparés ?]

## Extension Hooks

Aucun hook `before_bug_assess` n'est enregistré dans `.specify/extensions.yml`.

---

**Slug**: cyber-neon-design  
**Assessment path**: `.specify/bugs/cyber-neon-design/assessment.md`  
**Verdict**: valid  
**Severity**: medium  
**Next suggested step**: `/speckit-bug-fix slug=cyber-neon-design`
