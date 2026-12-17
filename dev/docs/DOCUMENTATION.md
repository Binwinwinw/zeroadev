# DOCUMENTATION.md — Convention documentaire

> Ce document explique comment maintenir la documentation du projet.
> Il ne décrit PAS le projet : voir PROJECT.md pour cela.
> Dernière mise à jour : 2026-12-14

## 1. Vue d'ensemble

Ce document définit les règles de documentation du projet, les responsabilités de chaque fichier et l'ordre dans lequel les informations doivent être mises à jour. Il s'adresse à l'équipe, aux contributeurs et aux agents IDE qui maintiennent le dépôt.

## 2. Cartographie des fichiers de documentation

| Fichier | Rôle | Public | Fréquence de mise à jour |
| --- | --- | --- | --- |
| README.md | Vitrine publique | Visiteurs, contributeurs | À chaque feature visible |
| LICENSE | Licence MIT | Tous | Jamais (sauf changement) |
| CLAUDE.md | Instructions Claude | Claude AI | Rare |
| .github/copilot-instructions.md | Instructions Copilot | Copilot | Rare |
| .memory/decisions.md | Historique chronologique | Toi + IDE | À chaque décision structurante |
| .memory/instructions.md | Règles impératives | IDE | Quand une règle émerge |
| .memory/preferences.md | Préférences de style | IDE | Quand une préférence émerge |
| .memory/quirks.md | Bizarreries spécifiques | IDE | Quand un piège est rencontré |
| .memory/security.md | Règles de sécurité | IDE + toi | À chaque nouveau risque |
| dev/docs/PROJECT.md | État technique interne | Toi + IDE | Après chaque chantier |
| dev/docs/DEPLOY.md | Guide de déploiement | Toi | Après chaque modification d'infrastructure |
| dev/docs/DOCUMENTATION.md | Cette convention | Toi + IDE | Si ajout/retrait de fichier doc |
| dev/docs/TODO.md | Checklist des tâches à faire | Toi + IDE | À chaque tâche terminée ou ajoutée |

## 3. Quand remplir chaque fichier

### README.md

Quand : nouvelle feature visible, changement d'installation, mise à jour publique.

Format : description, features, installation, usage, licence.

Anti-pattern : ne pas documenter les détails techniques dans README.md. Les détails techniques appartiennent à PROJECT.md.

### PROJECT.md

Quand : après chaque chantier terminé, lorsque l'état d'avancement change.

Format : architecture, conventions, état d'avancement, dette technique.

Anti-pattern : ne pas documenter l'historique des décisions dans PROJECT.md. Cet historique appartient à .memory/decisions.md.

### .memory/decisions.md

Quand : à chaque décision structurante qui change l'architecture, la convention, la structure de données ou les règles de sécurité.

Format : date + décision + justification + preuve avec fichier:ligne ou chantier.

Anti-pattern : ne pas documenter les fix mineurs comme une faute de frappe ou un oubli.

### .memory/instructions.md

Quand : une règle impérative doit être respectée, par exemple auditer avant de coder, attendre une validation ou modifier un fichier à la fois.

Format : verbes à l'infinitif, une règle par ligne.

Anti-pattern : ne pas mettre de préférences de style dans instructions.md. Elles appartiennent à .memory/preferences.md.

### .memory/preferences.md

Quand : une préférence de style ou de format émerge.

Format : choix + exemple.

Anti-pattern : ne pas mettre de règles impératives dans preferences.md. Elles appartiennent à .memory/instructions.md.

### .memory/quirks.md

Quand : un piège spécifique au projet est rencontré.

Format : quirk + impact + localisation.

Anti-pattern : ne pas documenter les choses évidentes ou déjà couvertes ailleurs.

### .memory/security.md

Quand : un nouveau risque est identifié ou une nouvelle règle de sécurité est nécessaire.

Format : règle + contexte + exemple.

Anti-pattern : ne pas documenter des généralités sans lien avec le projet.

### DEPLOY.md

Quand : après chaque modification d'infrastructure, nouveau serveur ou nouvelle configuration.

Format : procédure pas à pas, prérequis, rollback.

Anti-pattern : ne pas documenter le code dans DEPLOY.md. Le code appartient à PROJECT.md.

### TODO.md

Quand : quand une tâche est identifiée, commencée ou terminée.

Format : checklist avec cases à cocher (- [ ] / - [x]), catégorisée par chantier.

Anti-pattern : ne pas documenter les décisions dans TODO.md. Elles appartiennent à decisions.md. Ne pas documenter l'état d'avancement global dans TODO.md. Il appartient à PROJECT.md.

## 4. Comment remplir (format et ton)

- Langue : français pour la documentation, anglais pour le code.
- Ton : factuel, concis, sans marketing.
- Format : listes à puces, tableaux et blocs de code pour les exemples.
- Preuves : citer fichier:ligne quand possible.
- Dates : format YYYY-MM-DD, par exemple 2026-12-14.

## 5. Ordre de priorité en cas de doute

| Question | Fichier |
| --- | --- |
| Comment marche X ? | PROJECT.md |
| Pourquoi ce choix ? | .memory/decisions.md |
| Comment coder X ? | .memory/instructions.md |
| Quel style pour X ? | .memory/preferences.md |
| Quel piège éviter ? | .memory/quirks.md |
| Est-ce sécurisé ? | .memory/security.md |
| Comment installer/déployer ? | README.md ou DEPLOY.md |
| Quelle est la convention ? | DOCUMENTATION.md |
| Qu'est-ce qu'il reste à faire ? | TODO.md |

## 6. Règles d'or

- Une information = un seul fichier, sans duplication.
- Pas de généralités: uniquement des éléments spécifiques au projet.
- Preuve obligatoire pour les décisions structurantes.
- Mise à jour immédiate après les changements observés.
- Si un fichier devient obsolète, le supprimer ou le fusionner avec son fichier de remplacement.

## 7. Évolution de cette convention

Cette convention doit évoluer avec le projet :

- Ajout d'un fichier documentaire → ajouter une ligne au tableau de la section 2.
- Suppression d'un fichier documentaire → retirer sa ligne du tableau.
- Changement de rôle d'un fichier → mettre à jour la section 3 correspondante.
- Nouvelle règle documentaire → ajouter à la section 6.
