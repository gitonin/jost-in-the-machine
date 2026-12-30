# Jost in the machine

Carte de vœux 2027 interactive : https://gitonin.github.io/jost-in-the-machine/

- `index.html` : la version de Tonin. Ajouter `#public` à l'adresse pour la version sans texto.
- `ghost/` : la version partagée, `ghost/#de-Prenom`.
- `app.js`, `style.css` : le moteur commun ; `tonin.js` : les textes propres à Tonin. Trois langues : français, anglais, chinois.
- `config.js` : adresse du relais IA (facultatif).
- `relais-cloudflare.js` : le relais à coller dans un Worker Cloudflare gratuit, avec une liaison Workers AI nommée `AI`.
- `final-fr.mp3` : la phrase finale, de la voix de synthèse à la vraie voix de Tonin (non réutilisable).
- `voix.js` : synthèse vocale, dérivée de meSpeak.js / eSpeak, sous licence GNU GPL v3. Sources et licence dans `voix-source/`.
  Reconstruire : `npx esbuild voix-source/worker.js --bundle --minify-whitespace --minify-syntax --format=iife --platform=browser --external:fs --external:path --outfile=voix.js`

L'image et le personnage de Tonin ne sont pas réutilisables sans son accord.

- `k7/` : Tonin K7, la copie à mettre sur l'écran d'accueil (page de test, sans lien depuis le jeu). `repliques.js` contient toutes ses phrases. `k7/#test` : vœux illimités.
