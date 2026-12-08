# BAMASOFT BENIN – Site mono-page

Site vitrine d’une seule page pour **BAMASOFT BENIN** (développement logiciel, prestations informatiques, études de faisabilité).
Technologies : **HTML5, CSS3, JavaScript** (aucun framework, aucune compilation).

## Structure

```
bamasoft-benin-site/
├── index.html              # Page unique (sections Accueil, Services, Méthode, À propos, Contact)
├── css/style.css           # Styles (couleurs en variables CSS au début du fichier)
├── js/main.js              # Titre « machine à écrire », menu mobile, animation des cartes, formulaire
├── assets/
│   ├── logo.png            # Logo
│   ├── favicon.png         # Icône de l’onglet
│   ├── hero.webm           # Vidéo de la bannière
│   ├── hero-poster.jpg     # Image affichée avant/à la place de la vidéo
│   └── band-tech.jpg       # Fond du bandeau « Un projet en tête ? »
└── .github/workflows/pages.yml   # Déploiement automatique sur GitHub Pages
```

## Lancer en local

Ouvrir `index.html` dans le navigateur, ou, pour un serveur local :

```bash
python3 -m http.server 8000      # puis http://localhost:8000
# ou
npx serve .
```

## À personnaliser avant la mise en ligne

Ces valeurs sont des **exemples** à remplacer (rechercher dans `index.html`) :

| Élément | Valeur actuelle | Où |
|---|---|---|
| E-mail | `contact@bamasoft.bj` | section Contact, pied de page, `js/main.js` (destinataire du formulaire) |
| Téléphone / WhatsApp | `+229 00 00 00 00` | section Contact, pied de page |
| Bouton WhatsApp | `https://wa.me/22900000000` | fin de `index.html` (format : indicatif + numéro, sans « + ») |
| Réseaux sociaux | pages d’accueil de Facebook, LinkedIn, YouTube, TikTok | pied de page (`.soc`) |
| Adresse / horaires | Cotonou, lundi–vendredi 8 h–17 h | section Contact |

- **Phrases du titre animé** : tableau `P` dans `js/main.js`.
- **Couleurs** : variables `--accent`, `--dark`… en haut de `css/style.css`.
- **Formulaire** : il n’y a pas de serveur ; le bouton ouvre la messagerie du visiteur avec le message prérempli. Pour recevoir les demandes directement, brancher un service (Formspree, Netlify Forms, backend maison).

> **Vidéo de la bannière** : vérifier que vous avez le droit d’utiliser `assets/hero.webm` (elle contient des logos de marques tierces). Remplaçable par n’importe quelle vidéo WebM/MP4 du même nom.

## Mettre sur GitHub

```bash
cd bamasoft-benin-site
git init
git add .
git commit -m "Site mono-page BAMASOFT BENIN"
git branch -M main
git remote add origin https://github.com/<votre-compte>/bamasoft-benin-site.git
git push -u origin main
```

## Déployer

**GitHub Pages (automatique)** : dans le dépôt, *Settings → Pages → Source : GitHub Actions*.
Chaque `git push` sur `main` redéploie le site (workflow `.github/workflows/pages.yml`).
Adresse : `https://<votre-compte>.github.io/bamasoft-benin-site/`

**Netlify / Vercel** : importer le dépôt ; aucune commande de build, dossier de publication = racine (`.`).

**Hébergement classique (cPanel, FTP, VPS Nginx/Apache)** : envoyer le contenu du dossier (`index.html`, `css/`, `js/`, `assets/`) à la racine du site.
