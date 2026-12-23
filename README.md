# fbmguerin.github.io

Le site de [François Guerin](https://fbmguerin.github.io/) : un journal d'articles qui sert aussi de CV. [Hugo](https://gohugo.io/), GitHub Pages, [Sveltia CMS](https://sveltiacms.app/). Pas de pisteur, aucune police externe.

## Reprendre ce thème

1. **Forkez** ce dépôt en le nommant `<votre-compte>.github.io`, pour être servi à `https://<votre-compte>.github.io/`.
2. **Activez GitHub Pages** : *Settings → Pages → Source : GitHub Actions*. Chaque push sur `main` publie le site, et une reconstruction a lieu chaque nuit.
3. **Adaptez `hugo.toml`** : `baseURL`, `title`, et dans `[params]` : `github`, `avatar`, `favoris`, `courriel_nom`, `courriel_domaine`.
4. **Adaptez `static/admin/config.yml`** : `backend.repo` = `<votre-compte>/<votre-compte>.github.io`.
5. **Remplacez le contenu** : videz `content/articles/`, mettez votre nom dans `LICENSE` et `LICENSE-CONTENT.md`, supprimez `docs/` si vous voulez.

Pour construire en local : `hugo server` (Hugo 0.169.0, la version figée dans `.github/workflows/pages.yml`).

## Sveltia CMS (`/admin/`)

Rien à installer : Sveltia est chargé depuis unpkg, en version figée dans `static/admin/index.html`.

1. Créez un jeton GitHub : *Settings → Developer settings → Fine-grained tokens*, limité à ce dépôt, permission *Contents : Read and write*.
2. Ouvrez `https://<votre-compte>.github.io/admin/` (ou cliquez cinq fois vite tout en bas d'une page), puis *Sign in with Token*.
3. Chaque enregistrement est un commit sur `main`. Les images sont réduites en WebP et rangées dans le dossier de l'article.
4. Le bouton **Vidéo** (icône de pellicule) insère une vidéo : fichier MP4, image d'aperçu facultative (sinon, une image est prise dans la vidéo à la publication), légende. Les fichiers vont dans le dossier de l'article, et le texte reçoit une ligne `{{< video src="nom.mp4" … >}}`. Gardez les vidéos légères (quelques Mo) : l'envoi passe par l'API GitHub, qui coupe les requêtes trop lentes, et le site publié ne doit pas dépasser 1 Go. Une grosse vidéo s'ajoute plutôt par git, à côté de `index.md`, avec la même ligne écrite à la main.
5. Le bouton **Code depuis une forge** affiche des lignes de code à partir de leur lien.
6. Les **tags** se choisissent dans un menu et sont rangés dans `data/tags/`. Pour en renommer un partout : section *Tags*, ouvrir le tag, menu ⋮ puis *Modifier le slug*. Un tag créé ou renommé demande aussi d'ajuster `view_filters` dans `static/admin/config.yml`.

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
