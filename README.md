# Portfolio — Hugo BEN BRAHIM

Portfolio statique en français et en anglais, inspiré de la structure et de l’approche typographique de studionvzt.com. HTML, CSS et JavaScript natifs, sans dépendance de compilation.

## Lancer

Depuis ce dossier :

```sh
python3 -m http.server 5173
```

Ouvrir http://localhost:5173. Le site peut aussi être servi par tout hébergement statique.

## Personnaliser

- `index.html` : profil, présentation, expertises et visuels.
- `about.html` : page À propos / About avec le portrait et la biographie. Les textes FR/EN sont dans `translations.js` ; le portrait local est `assets/hugo-ben-brahim.jpg`.
- `script.js` : animations discrètes au défilement. Les liens du pied de page sont dans `index.html` et les pages `articles/`.
- `style.css` : couleurs, disposition, responsive et animations.
- `translations.js` : textes de l’interface en français et en anglais.
- `site-language.js` : sélecteurs de langue du site et des articles. Le français est la langue par défaut ; le choix est mémorisé localement et partagé entre l’accueil et les articles. Le changement de langue ne modifie pas les URL. Sans JavaScript, la version française reste lisible.

La galerie présente quatre articles distincts issus des six publications du [profil Medium de Hugo](https://medium.com/@hugobenbrahim). Chaque carte ouvre une page locale dans `articles/` avec le texte intégral, les illustrations et légendes, la date et le temps de lecture estimé. Chaque article partage une seule URL pour ses deux langues, avec un sélecteur FR / EN qui change le texte, le titre, la date, le temps de lecture et la source sans recharger la page. La galerie ne présente qu’une carte par sujet. Les deux versions sont intégrées à la page HTML. Les versions anglaises de « DesignOps à CANAL+ » et « De l’insight à la priorisation façon Jobs-to-be-done » sont des traductions réalisées pour le portfolio ; les deux autres utilisent les versions anglaises déjà publiées. Les illustrations restent dans leur langue d’origine. Les anciennes adresses anglaises redirigent vers la page commune. Les images sont enregistrées dans `assets/` ; aucun flux Medium n’est requis pour lire les articles. Un lien vers la publication d’origine reste disponible en bas de chaque article. Les pixels de suivi et pieds de page automatiques de Medium ont été retirés.

Les données proviennent du flux RSS public consulté le 22 octobre 2026 ; cette sélection est statique et ne se synchronise pas automatiquement. Modifier les cartes dans `index.html` et les pages dans `articles/` pour ajouter ou modifier les publications. Le pied de page commun inclut LinkedIn, l’adresse `hugobenbrahim@gmail.com` et la fiche theses.fr.

Navigation au clavier, lecture intégrale sur le site, navigation entre les articles, accordéons accessibles, mise en page mobile et prise en compte de la réduction des animations.

Photographie : Unsplash. Police : Manrope, licence SIL Open Font License (fichier `assets/OFL.txt`). Les compositions graphiques sont créées pour ce portfolio.
