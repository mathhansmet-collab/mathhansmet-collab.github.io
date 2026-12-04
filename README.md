# mathhansmet-collab.github.io — Portail « Déplacements & Sorties PMR »

Page d'accueil de l'écosystème, servie à la racine : https://mathhansmet-collab.github.io/

| Application | Dépôt | Adresse |
|---|---|---|
| 🗺 GPS PMR | `GPS_PMR` | `/GPS_PMR/` |
| 🎉 Roule & Sors | `roule-et-sors` | `/roule-et-sors/#sorties` |

## Passerelle Roule & Sors → GPS PMR
Roule & Sors ouvre `../GPS_PMR/?dest_lat=LAT&dest_lon=LON&dest_name=NOM&dest_addr=ADRESSE`.
GPS PMR lit ces paramètres au chargement, pré-remplit la destination et calcule l'itinéraire depuis la position de l'utilisateur.

## Hors-ligne
`sw.js` met en cache uniquement les fichiers du portail. Il laisse passer toutes les autres requêtes :
chaque application garde son propre service worker. Incrémentez `VERSION` dans `sw.js` à chaque mise à jour du portail.
