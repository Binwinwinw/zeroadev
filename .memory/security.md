# Security

- Aucun fichier .env ni secret n'a été trouvé à l'audit du dépôt.
- Ne jamais ajouter de mot de passe, token, clé API ou secret dans les fichiers publics.
- localStorage ne doit contenir que progression, cases cochées et badges non sensibles.
- Ne stocker aucun mot de passe ou jeton dans surlchemin.progression.
- Ajouter target="_blank" et rel="noopener noreferrer" aux liens externes nouveaux.
- Surveiller innerHTML à index.html:1998: badgeId est interpolé dans une notification statique. Aucun champ utilisateur direct n'est branché actuellement; ne pas injecter de donnée utilisateur sans échappement ou textContent.
- Valider les identifiants de checkboxes et les clés de badges avant manipulation DOM.
- Ne pas restaurer les anciennes clés badges et progression avec la nouvelle structure.
- Ne pas utiliser SQL, injection serveur ou données backend car le site est actuellement statique.
- Ne pas ajouter d'analytics avec cookies sans prévoir le bandeau RGPD.
- Ne pas remettre une adresse de contact en dur sans adresse vérifiée.

