# Site Papicops

## Structure
- `index.html` : l'accueil (présentation, derniers lieux, le projet)
- `apropos/index.html` : la page À propos
- `atlas/index.html` : l'Atlas, tous les lieux rangés par ville
- `lieux/fourviere/` : un dossier par lieu. Le QR code d'un cadre pointe vers `tonsite.fr/lieux/fourviere/`
- `style.css` et `site.js` : le style et les animations de tout le site
- `moi.jpg` (à ajouter) : ton portrait pour la section À propos

## Ajouter un lieu
1. Copier le dossier `lieux/fourviere` et le renommer, ex. `lieux/pont-lafayette` (minuscules, tirets, sans accents).
2. Mettre la photo dedans, sous le nom `photo.jpg` (2400 px de large max).
3. Modifier son `index.html` : titre, infos, les deux histoires, la carte. Tout ce qui est surligné en jaune est à remplir. Si aucun cadre n'a été déposé, supprimer le bandeau jaune du haut et la section « Le dépôt ».
4. Dans `atlas/index.html`, copier un bloc `<a class="place">` dans la bonne ville (ou copier une section `<section class="city">` pour une nouvelle ville). Mettre à jour les compteurs.
5. Dans `index.html`, mettre le lieu dans « Derniers lieux » (garder les 2 ou 3 plus récents).

## Mettre en ligne (gratuit)
- Glisser le dossier `papicops-site` sur https://app.netlify.com/drop
- Ensuite, acheter un nom de domaine (ex. papicops.fr, environ 10 €/an) et le relier à Netlify.

## QR code
À générer une fois l'adresse finale connue (ex. `https://papicops.fr/lieux/fourviere/`).
Imprime-le en 3 cm minimum et teste-le avant de coller.
