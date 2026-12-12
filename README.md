# Party QR

Une affiche rose avec un vrai QR code qui ouvre la seconde invitation. Site statique, sans serveur ni base de données.

## Déploiement
1. Dépose le dossier sur GitHub.
2. Importe le dépôt sur Vercel. Framework preset : **Other**. Build command : **vide**. Output directory : **.** (racine du dépôt).
3. Ouvre l’URL publique de Vercel. La page remplit automatiquement le lien de l’invitation.
4. Clique sur **Générer l’affiche**, puis **Télécharger le PNG**.
5. Teste le QR code avec un autre appareil avant de partager.

## Test local
Depuis le dossier du projet, lance `npx serve -l 3000 .` puis ouvre `http://localhost:3000`.

Attention : le lien `localhost` ne fonctionne pas sur le téléphone des invités. Génère la version finale depuis l’adresse Vercel.

## Fichiers
- `index.html` : studio de génération.
- `invitation.html` : page révélée après scan.
- `public/images/affiche-rose.jpg` : affiche de départ.
- `public/images/invitation.jpg` : seconde image.
- `js/qr-generator.js` : création du QR via QRCode.js (CDN).
- `js/canvas.js` : fusion et export PNG.

Le QR code déjà dessiné dans la deuxième image est conservé tel quel : il n'est pas utilisé par l'application.

La bibliothèque QRCode.js est chargée depuis cdnjs, donc une connexion Internet est nécessaire lors de la génération. Les invités n'ont besoin que d'un navigateur et du lien public.
# Qr_code
