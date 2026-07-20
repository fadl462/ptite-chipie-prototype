# P'tite Chipie — Prototype de site (Accueil + Fiche produit)

Prototype statique HTML/CSS/JS pour la refonte du site P'tite Chipie
(savons artisanaux, Reconvilier, Jura bernois), livré pour conversion
en thème WordPress/WooCommerce.

## Pages
- `index.html` — Page d'accueil (header, slider hero, histoire de la marque,
  arguments de vente, sélection de savons, bannière éditoriale, avis clients,
  galerie Instagram, newsletter, footer)
- `produit.html` — Fiche produit (Savon d'Alep d'Ici 40%) avec galerie,
  sélecteur de quantité, onglets d'information, produits associés

## Structure
```
css/style.css     — design system (couleurs, typographie, composants)
js/main.js        — interactions (slider, panier, favoris, onglets, etc.)
assets/logo.png   — logo fourni par le client
```

## Notes
- Les blocs colorés (`.art-block`) remplacent les photographies produit
  réelles — à substituer par de vraies photos avant mise en ligne définitive.
- Police d'écriture : Cormorant Garamond (titres) + Manrope (texte courant),
  chargées depuis Google Fonts.
- Site 100% statique, sans dépendance de build : ouvrable directement
  dans un navigateur ou déployable sur GitHub Pages / Netlify.
