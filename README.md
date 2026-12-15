# Web-CV · Ariel Amzallag

CV interactif en français et en anglais. Chaque techno affichée dans la section Compétences sert réellement à construire ou à faire tourner la page. Sur le site, le bouton **« Voir comment ce site est fait »** (ou la commande `seams` du terminal) encadre chaque morceau avec la techno qui le fait tourner.

## Où sert chaque techno

| Techno | Rôle sur ce site | Fichier |
| --- | --- | --- |
| JavaScript | interactions, palette Ctrl K, terminal | `src/app.js` |
| Vue.js | grille réactive des projets | `src/index.html` (`#projApp`), `src/app.js` |
| React | section Compétences | `src/app.js` (`Skills`) |
| SQL | les projets sont dans une base SQLite (sql.js, WebAssembly) ; chaque filtre est une requête, et `sql SELECT …` marche dans le terminal | `src/app.js` (`runFilter`) |
| C | classement « fuzzy » des résultats de recherche, compilé en WebAssembly | `wasm/search.c` |
| C++ | « projets liés » (masques de bits, popcount), compilé en WebAssembly sans bibliothèque standard | `wasm/related.cpp` |
| Assembleur | graine quotidienne du shader, écrite à la main en WebAssembly texte | `wasm/daily.wat` |
| GLSL | shader du bandeau, exécuté en WebGL | `src/app.js` (`FRAG`) |
| GLSL · WebGL2 | démos jouables dans les projets : automate sable / eau calculé sur le GPU (The Shore of Ashes), 6 passes de post-traitement sur une scène HDR (GPoseStudio) | `src/live.js` |
| HLSL | le même shader porté pour DirectX, affiché à côté | `src/app.js` (`HLSL`) |
| ImGui | panneau de réglages du shader, au style Dear ImGui | `src/index.html` (`.imgui`) |
| Rust | génère les couvertures SVG des projets à la construction | `covers/src/main.rs` |
| Python | vérifie les données et calcule les chiffres du bandeau ; bloque la CI en cas d'erreur | `scripts/check_and_stats.py` |
| Node.js | assemble le site | `build/build.mjs` |
| Git · CI/CD | GitHub Actions vérifie, construit et déploie sur GitHub Pages | `.github/workflows/deploy.yml` |
| Steam Audio (principe) | sons d'interface spatialisés HRTF avec Web Audio, désactivés par défaut | `src/app.js` (`blip`) |
| Android | installable comme une appli (manifeste PWA) | `src/manifest.webmanifest` |
| Docker · Linux | image nginx Alpine prête à servir le site | `Dockerfile` |

Les moteurs (Unreal, Unity, Godot) et les outils 3D (Blender, Houdini, Grasshopper, Krita) ne tournent pas dans un navigateur : ils sont montrés à travers les projets.

## Modifier le contenu

Tout le texte (projets, parcours, compétences, en français et en anglais) est dans `data/cv.json`. Le script Python refuse la construction s'il manque une traduction, si une techno est inconnue ou si un lien n'est pas en https.

### Ajouter une vidéo à un projet

1. Exporter un extrait court (5 à 15 s, sans son, 720p), puis le compresser :
   ```powershell
   ffmpeg -i capture.mp4 -t 12 -an -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 28 -preset veryfast -movflags +faststart src/media/mon-projet.mp4
   ffmpeg -ss 2 -i src/media/mon-projet.mp4 -frames:v 1 -q:v 4 src/media/mon-projet.jpg
   ```
   Viser moins de 4 Mo par vidéo.
2. Dans `data/cv.json`, ajouter au projet : `"media": {"v": "media/mon-projet.mp4", "poster": "media/mon-projet.jpg"}`.

La carte lit la vidéo en boucle, sans son, seulement quand elle est à l'écran (jamais si l'utilisateur a demandé moins d'animations). La fiche du projet l'affiche avec les contrôles. Le script Python refuse la construction si un fichier indiqué manque.

## Construire en local

Prérequis : Node.js 18+, Python 3, Rust (cargo), Clang avec `wasm-ld` (sous Windows : l'installeur LLVM officiel les fournit).

```bash
npm ci
npm run vendor
npm run build     # écrit dist/
npm run serve     # http://localhost:8080
```

## Mettre en ligne

**GitHub Pages** : poussez le dépôt sur GitHub, puis dans *Settings › Pages*, choisissez *Source : GitHub Actions*. Chaque push sur `main` reconstruit et redéploie le site. Le numéro de build et le lien vers le code apparaissent en bas de page.

**Docker** :

```bash
docker build -t web-cv .
docker run -p 8080:80 web-cv
```

**Ailleurs** : copiez le contenu de `dist/` sur n'importe quel hébergement statique (Netlify, OVH…). Il faut servir les fichiers par HTTP : ouvert en double-clic, le navigateur bloque le chargement de SQLite.
