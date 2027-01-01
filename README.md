# Journée Matthieu

Outil de choix pour la journée de juin 2027.

## Mettre à jour les prix et les activités

Tout ce qui change est dans `data.js` : week-ends, logements (prix, disponibilités), fiches, activités et date de relevé (`RELEVE`). La page `index.html` n'a pas besoin d'être modifiée.

Pour un logement, `d` donne pour chaque week-end `[prix total, date de fin d'annulation gratuite]`, ou `["U"]` occupé, `["M3"]` minimum 3 nuits, `["?"]` non lu.
