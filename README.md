# fbmguerin.github.io

Le site de [François Guerin](https://fbmguerin.github.io/) : un journal d'articles qui sert aussi de CV. [Hugo](https://gohugo.io/), GitHub Pages, un petit éditeur maison sur `/admin/`. Pas de pisteur, aucune police externe.

## Reprendre ce thème

1. **Forkez** ce dépôt en le nommant `<votre-compte>.github.io`, pour être servi à `https://<votre-compte>.github.io/`.
2. **Activez GitHub Pages** : *Settings → Pages → Source : GitHub Actions*. Chaque push sur `main` publie le site, et une reconstruction a lieu chaque nuit.
3. **Adaptez `hugo.toml`** : `baseURL`, `title`, et dans `[params]` : `github`, `avatar`, `favoris`, `courriel_nom`, `courriel_domaine`.
4. **Adaptez `assets/admin/index.html`** : `data-depot` = `<votre-compte>/<votre-compte>.github.io`, et le nom et l'avatar de la barre.
5. **Remplacez le contenu** : videz `content/articles/`, mettez votre nom dans `LICENSE` et `LICENSE-CONTENT.md`, supprimez `docs/` si vous voulez.

Pour construire en local : `hugo server` (Hugo 0.169.0, la version figée dans `.github/workflows/pages.yml`).

## Éditeur (`/admin/`)

Rien à installer et aucun serveur : la page lit et écrit le dépôt par l'API de GitHub, depuis le navigateur.

1. Créez un jeton GitHub : *Settings → Developer settings → Fine-grained tokens*, limité à ce dépôt, permission *Contents : Read and write*.
2. Ouvrez `https://<votre-compte>.github.io/admin/` (ou cliquez cinq fois vite tout en bas d'une page) et collez le jeton. Il est oublié à la fermeture de l'onglet, sauf si vous cochez *Rester connecté* : il est alors gardé dans le navigateur.
3. **Tags** : cochez des articles, puis cliquez sur un tag pour l'ajouter ou le retirer. Filtrez par un tag pour le renommer ou le retirer partout. *Ordre des tags* règle leur ordre sur le site ; il est écrit dans `data/ordre_tags.yaml`, et sans ce fichier les tags les plus utilisés passent en premier.
4. **Créer** : un article naît en brouillon. Son adresse suit le titre, ou se choisit, jusqu'au premier enregistrement.
5. **Images et vidéos** : bouton *Image ou vidéo*, glisser-déposer ou coller. Les images sont réduites en WebP, ce qui efface aussi leurs métadonnées. Les vidéos (MP4, WebM, 40 Mo au plus) partent telles quelles, avec leurs métadonnées : une vidéo de téléphone peut contenir le lieu où elle a été filmée. Les fichiers vont dans le dossier de l'article ; ceux que le texte ne cite plus apparaissent sur la ligne *Fichiers*, pour les réinsérer ou les supprimer.
6. **Enregistrer** : un seul commit sur `main` pour toutes les modifications en attente ; *Voir* les montre d'abord, et le résultat s'affiche à côté du bouton. Avant cela, le travail est gardé dans le navigateur. Si un article a changé ailleurs entre-temps, rien n'est écrit et l'éditeur demande quelle version garder.

Les bibliothèques (Markdown, YAML, différences…) sont chargées depuis unpkg, en version figée et contrôlée par empreinte (`integrity`) dans `assets/admin/index.html`. Pour en mettre une à jour : changer la version dans l'adresse, puis l'empreinte :

```sh
curl -s https://unpkg.com/<paquet>@<version>/<fichier> | openssl dgst -sha384 -binary | base64
```

## Calendrier GitHub (pied de page)

Le pied de page affiche le calendrier de vos contributions GitHub : les douze derniers mois, et un bouton par année. Les données sont récupérées à chaque build par [lowlighter/metrics](https://github.com/lowlighter/metrics) (plugin *calendar*, sortie JSON), puis la grille est construite en HTML aux couleurs du thème. Aucun appel à un service tiers depuis le navigateur des visiteurs.

Facultatif : sans le secret ci-dessous, le site se construit normalement, sans calendrier.

1. Créez un jeton **classique**, sans aucune case cochée (lecture des données publiques seulement) : *Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token (classic)*.
2. Dans ce dépôt : *Settings → Secrets and variables → Actions → New repository secret*, nom `METRICS_TOKEN`, valeur : le jeton.
3. Relancez le workflow *Pages* (*Actions → Pages → Run workflow*).

Pour compter aussi vos contributions privées (en nombre seulement), cochez *Include private contributions on my profile* dans *Settings → Public profile*.

## Écrire

Un article = un dossier : `content/articles/<nom>/index.md`, plus ses images. Adresse : `/articles/<nom>/`.

```yaml
---
title: Mon article        # obligatoire
date: 2026-11-12          # obligatoire
tags: [linux]
resume: Facultatif, sinon le premier paragraphe.
draft: true               # brouillon, non publié
epingle: true             # en tête de l'accueil…
epingle_jusqu_au: 2027-01-31   # …jusqu'à cette date
---
```

- Adresse courriel dans un article : `{{</* courriel */>}}`. L'adresse n'est jamais écrite en clair et n'est décodée qu'au clic.
- Vidéo : `{{</* video src="nom.mp4" poster="apercu.webp" legende="…" */>}}`, fichiers dans le dossier de l'article (`poster` et `legende` facultatifs). Rien n'est téléchargé avant le clic, pas de lecture automatique.
- Code : `{{</* code "https://github.com/<compte>/<dépôt>/blob/<réf>/<fichier>#L10-L40" */>}}`. GitHub, GitLab, Forgejo et Codeberg. Les lignes sont relues à chaque construction du site : pour qu'elles ne bougent pas, prenez un lien qui contient l'identifiant du commit (touche `y` sur GitHub).
- Page à part (`uses`, `now`…) : `content/pages/<nom>/index.md`, servie à `/<nom>/`.
- CV : `content/pages/cv/index.md`, servi à `/cv/`. Le PDF à télécharger est refait à chaque publication à partir de cette page, il n'y a rien à exporter. Viser une page A4 : l'aperçu avant impression du navigateur donne le même résultat.
- Renommer un dossier remet sa date de révision à zéro (elle vient de git).

## Crédit

Le pied de page de toute copie affiche « Thème par François Guerin », avec un lien vers mon site. Ce n'est pas une obligation (licence MIT), mais ça me fait plaisir de le voir. Si vous refaites le pied de page, voici le lien à garder :

```html
Thème par <a href="https://fbmguerin.github.io/">François Guerin</a>
```

ou, si vous l'avez beaucoup modifié :

```html
Thème dérivé de celui de <a href="https://fbmguerin.github.io/">François Guerin</a>
```

## Licences

Code : [MIT](LICENSE). Textes et images des articles : [CC BY 4.0](LICENSE-CONTENT.md).
