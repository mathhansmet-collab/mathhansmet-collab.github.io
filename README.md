# mathhansmet-collab.github.io — Portail « Déplacements & Sorties PMR »

Page d'accueil de l'écosystème, servie à la racine : https://mathhansmet-collab.github.io/

## Applications

| Application | Dépôt | Adresse | Liée depuis le portail |
|---|---|---|---|
| 🗺 GPS PMR | [`GPS_PMR`](https://github.com/mathhansmet-collab/GPS_PMR) | `/GPS_PMR/` | Oui |
| 🎉 Roule & Sors | [`roule-et-sors`](https://github.com/mathhansmet-collab/roule-et-sors) | `/roule-et-sors/#sorties` | Oui |
| ✉️ Clarimail | [`clarimail`](https://github.com/mathhansmet-collab/clarimail) | `/clarimail/` | Non |

Chaque application vit dans **son propre dépôt** et est publiée par GitHub Pages sous le même domaine.
Depuis le 06/12/2026, **Clarimail n'est plus dans ce dépôt** : le dossier `clarimail/` a été supprimé et l'application est publiée depuis le dépôt `clarimail`, à la même adresse.

## Structure des fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page du portail (cartes vers GPS PMR et Roule & Sors) |
| `manifest.webmanifest`, `icons/` | Installation PWA du portail |
| `sw.js` | Service worker du portail (constante `VERSION`) |

## Passerelle Roule & Sors → GPS PMR

Roule & Sors ouvre `https://mathhansmet-collab.github.io/GPS_PMR/?lat=LAT&lon=LON&name=NOM&addr=ADRESSE&profile=…&parking=…&from=…`.
GPS PMR lit ces paramètres au chargement, pré-remplit la destination et calcule l'itinéraire. L'ancien format `dest_lat` / `dest_lon` / `dest_name` / `dest_addr` est toujours accepté. Le détail des paramètres est dans les README des deux dépôts.

## Hors ligne

`sw.js` est à la racine du site, donc sa portée couvre aussi `/GPS_PMR/`, `/roule-et-sors/` et `/clarimail/`. Il met en cache les fichiers du portail et les fichiers principaux de Clarimail (`/clarimail/index.html`, manifeste, icônes) pour que Clarimail s'ouvre hors ligne. Toutes les autres requêtes passent sans traitement : GPS PMR et Roule & Sors gardent leur propre service worker.

Incrémentez `VERSION` dans `sw.js` (actuellement `portail-v3`) à chaque mise à jour du portail.

## Lancer en local

```bash
python3 -m http.server 8080
# puis ouvrez http://localhost:8080/
```

## Déploiement GitHub Pages

Settings → Pages → Branch : `main` / `(root)`. Comme ce dépôt s'appelle `mathhansmet-collab.github.io`, il est publié à la racine du domaine. Les autres dépôts sont publiés dans des sous-dossiers.

## Changements récents

**05 → 06/12/2026**
- **Clarimail déplacé dans son propre dépôt** (`mathhansmet-collab/clarimail`) : le dossier `clarimail/` est supprimé d'ici, l'adresse `/clarimail/` ne change pas.
- Maintenance : Clarimail disponible hors ligne via `sw.js` (`portail-v3`), ajustements iOS / Android / PC.
- Avant le déplacement, Clarimail avait reçu ici : relève toutes les 10 s, onglets Spam et Messages envoyés, transfert de mails, bouton Jour / Nuit, adresses ouvertes dans GPS PMR, compatibilité avec Google Apps Script.
