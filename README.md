# Imposter Darija

Jeu de déduction en Pass & Play, 100 % darija marocaine. Aucune installation : ouvre `index.html` dans un navigateur.

## Structure
```
imposter-darija/
├── index.html      page unique, charge les fichiers ci-dessous
├── css/style.css   design, thèmes clair/sombre
└── js/
    ├── data.js     les 360 mots par catégorie (à enrichir ici)
    ├── state.js    réglages, sauvegarde localStorage, pool de mots
    ├── game.js     tirage du mot, des imposteurs, de l’ordre
    ├── ui.js       rendu de chaque écran
    └── main.js     clics, saisies, démarrage
```
Les scripts sont chargés dans cet ordre (important).

## Ajouter des mots
Dans `js/data.js`, ajoute une chaîne au tableau `words` d’une catégorie, ou une nouvelle catégorie `{id, title, words:[...]}`.

## Tester sur téléphone
Mets le dossier sur un hébergeur statique (Netlify, GitHub Pages, Vercel) et ouvre le lien, ou lance `python3 -m http.server` sur ton PC puis ouvre `http://IP-DU-PC:8000` depuis le téléphone (même Wi‑Fi).
