# Berber Brunch — menu digital

Site statique HTML / CSS / JavaScript, sans installation ni compilation. Ouvrir `index.html` pour consulter le menu, ou servir ce dossier avec un serveur statique. Déployer `index.html`, `style.css`, `script.js`, `catalogue.js` et le dossier `images/` ensemble sur Netlify, Vercel ou GitHub Pages.

## Contenu et configuration

- 23 produits et prix vérifiés contre le PDF officiel. L’omelette végétarienne est à **30 MAD** (la référence graphique affiche 20 MAD).
- Traductions FR, EN, ES et IT. Les descriptions FR et EN suivent le PDF ; accents français rétablis car l’extraction PDF contient des caractères manquants.
- Numéro centralisé dans `script.js`, constante `WHATSAPP_NUMBER` : **212662548923**, confirmé par le client pour les commandes et WhatsApp.
- 17 photos de produits et une image d’accueil générées ; les six autres boissons réutilisent le visuel fourni (limite imagegen atteinte).
- Les photographies générées avec l’outil imagegen sont des illustrations du menu : validation du restaurant nécessaire avant publication. Prompts individuels dans `images/prompts.json`.
- Aucune commande n’est envoyée automatiquement : le bouton ouvre WhatsApp avec un message prérempli. Le panier est conservé.
- Livraison : frais à confirmer par le restaurant. Aucun paiement en ligne.

## QR codes

Le paramètre `?table=1` jusqu’à `?table=10` présélectionne une table. Aucun QR provisoire avec une fausse URL n’est fourni.

Après confirmation du domaine public, générer les 11 QR avec le script optionnel :

```powershell
python -m pip install "qrcode[pil]"
python tools/generate_qr.py https://votre-domaine-confirme.ma/
```

Les PNG et un index des liens sont créés dans `output/qr/`. Cette commande de préparation n’est pas une dépendance du site.

## Tests

`tools/test.cjs` contrôle le navigateur Chromium : 23 cartes, quatre catégories, total exact, quantités, suppression, panier vide, persistance, traductions, dix tables, présélection URL, trois modes, validations et contenu WhatsApp sans envoyer de commande, absence de débordement aux largeurs 320 / 390 / 768 / 1440 et absence d’erreurs JavaScript.

Outils de développement uniquement : `npm install --prefix tools/qa playwright`, puis `python -m http.server 4173 --bind 127.0.0.1` et `node tools/test.cjs`. Chrome doit être installé au chemin défini dans le test. Le site déployé n’utilise aucune de ces dépendances.

## Photos réelles
Quatre photos réelles intégrées : msemen, baghrir, harcha et cappuccino. Sources et licences dans credits.html et images/real/credits.json. Elles sont des références, pas des photos des préparations du restaurant. Les autres images restent inchangées.

## Mise à jour photos — catalogue complet
Les 23 cartes et le hero affichent désormais des photographies réelles de référence, hébergées localement. Les formules partagent deux scènes marocaines ; khlii et amlou utilisent des détails de la même scène. Aucun visuel généré ne reste affiché. Sources, auteurs et licences : credits.html et images/real/credits.json. Présentation et accompagnements indicatifs ; validation du restaurant avant publication.

## Design de référence
Interface revue sur le modèle de l’affiche fournie : bannière originale, fond bois sombre, navigation dorée, rubans orange, cartes crème, prix rouges et appel WhatsApp vert. Photos réelles conservées. Omelette végétarienne à 30 MAD selon PDF officiel. Styles spécifiques dans reference.css.

## Header et boissons — version 2
Header généré sans boutons intégrés : images/generated-v2/header.webp. Contrôles de langue indépendants avec quatre drapeaux SVG locaux. Icône WhatsApp SVG locale sur les boutons de commande. Les 8 boissons sont générées dans images/generated-v2/16.webp à 23.webp. Prompts : images/generated-v2/prompts.json. Illustrations à valider par le restaurant avant publication.
