---
title: Migration de la vie numérique d'une pro, de OVH à Infomaniak
date: 2026-08-01
tags:
  - cv
  - travail
  - ia
resume: "Une mission complète pour une sophrologue messine, rémunérée et menée seul : site, mails, cloud, PC et téléphone, d'OVH et Google vers Infomaniak."
draft: false
epingle: false
---

J'avais mis une affiche dans une boulangerie pour proposer mes services. Inès Nigon, sophrologue et praticienne en hypnose à Metz, l'a vue et m'a contacté : ses mails ne fonctionnaient plus. Ils étaient sur un serveur Exchange chez OVH, comme son site.

J'ai migré directement au lieu de chercher à diagnostiquer: le manager d'OVH (au passage : affreux) ne me donnait pas assez la main, et le support n'aidait pas.

Bref : ~~OVH Google Drive Google Photos OneDrive~~ ---> Infomaniak. Tout ce qui suit a été fait fin août début septembre 2026. Rémunérée, menée seul.

## Le site

L'ancien site était un WordPress plus mis à jour depuis... ... ... 2015 (!). Ceux qui savent, savent. Ah au passage c'était le thème par défaut de l'époque, moche au possible et pas du tout adapté, le one page actuel est bien mieux.

Ah oui, chez OVH, à côté du site en production, il y avait un brouillon, toujours en ligne. Il avait une section commentaires qui recevait du spam, et WordPress prévenait Mme Nigon par mail à chaque fois.
Le nom de domaine était chez OVH, je l'ai transféré.

Le nouveau site, [ines-sophro.com](https://ines-sophro.com/#:~:text=Site%20cr%C3%A9%C3%A9%20en%202026%20par%20Fran%C3%A7ois%20Guerin), est à la fois mon premier site vibecodé et le premier que je mets en production.

La première version faite par l'IA était immonde, j'ai dû la reprendre sur tout. Entre autres je lui ai demandé des choses précises comme une seule page, gestion des 404, telle couleur, tels textes repris de l'ancien site, la photo placée comme ceci... Avec des contraintes claires : statique, minifié, aucune ressource externe.

J'ai aussi optimisé les images à la main avec [Squoosh](https://squoosh.app/), que je connais depuis longtemps et que je recommande.

![](Capture%20d%27%C3%A9cran_20261216_181218.webp "Le site d'Inès Nigon, affiché dans Ladybird Browser")

![](Screenshot%202026-12-16%20at%2018-15-52%20In%C3%A8s%20Nigon%20%E2%80%94%20Sophrologie%20%26%20Hypnose.webp "Lapage complète (desktop)")

![](Screenshot%202026-12-16%20at%2018-17-01%20In%C3%A8s%20Nigon%20%E2%80%94%20Sophrologie%20%26%20Hypnose.webp "La page complète (mobile, Galaxy S25 Ultra simulé avc les Devtools Firefox)")

## Les mails et clouds

J'ai créé deux comptes, que j'ai liés entre eux.

- Un compte perso, avec une adresse en @ik.me, où j'ai mis toutes ses photos et tous ses documents personnels, venus de Google et de OneDrive : 1 To de cloud pour 20 € par an. J'ai aussi redirigé son ancienne adresse Gmail vers la nouvelle.
- Un compte pro, avec son site, son nom de domaine, ses mails et son drive pro. Depuis, elle n'a eu aucun problème de mails.

Toute sa vie est dessus maintenant. J'ai donc sécurisé le tout avec une double authentification par code à usage unique (OTP), et fourni les codes de secours.

Ensuite, résiliation d'OVH, Google et OneDrive. Elle paie maintenant moitié moins cher, et a beaucoup plus.

## Le PC

J'ai réinstallé Windows sur son PC, une Microsoft Surface, et configuré :

- le chiffrement du disque avec BitLocker ;
- la reconnaissance faciale Windows Hello (magique pour elle) ;
- la synchronisation avec son cloud ;
- le lien avec son téléphone ;
- l'imprimante.

(au passage : je ne recommande pas les Microsoft Surface, sauf si vous aimez les pièces de remplacement hors de prix (quand c'est remplaçable. Je pensais au clavier en Alcantara, 200 boules c'est pas sérieux Microsoft))

## Trier ses fichiers, avec l'IA mais pas n'importe comment

J'ai trié ses fichiers et refait toute l'arborescence.

Pour les photos, l'IA n'a vu que les noms et l'arborescence, jamais les photos elles-mêmes. Les doublons ont été supprimés automatiquement, avec des outils.

Pour les documents, j'ai utilisé Claude Haiku, en effort élevé, avec un prompt de cadrage pour la mission. Il avait le droit de lire le début et la fin d'un document quand son nom n'était pas clair. C'était mon compte Claude perso (offre Pro), avec l'entraînement sur mes données désactivé. Ce n'est pas parce que beaucoup de gens ne font pas attention que j'ai le droit de ne pas le faire.

## Le téléphone

Son ancien téléphone était défaillant, je lui en ai fait changer.
Je lui avais demandé d'acheter un Fairphone, mais elle a préféré aller dans une boutique physique, où la quiche de service lui a recommandé un Samsung. Elle m'a ensuite expliqué que l'achat en ligne était une chose inconcevable, trop vieille, besoin de voir la chose, etc.

Sur le nouveau, j'ai :

- désinstallé les logiciels préinstallés inutiles (bloatwares) avec ADB ;
- configuré le blocage des pubs et la synchronisation du navigateur ;
- bloqué les appels de démarchage avec Saracroche ;
- configuré la synchronisation avec son PC.

Je lui ai aussi montré comment scanner un QR code avec la fonction intégrée à Android, au lieu d'installer une application douteuse du Play Store.

## Et après

Elle a adoré mes services. Elle m'a rappelé plus tard pour un petit problème, vite réglé.

Plus récemment, elle m'a appelé pour le téléphone de sa mère, une octogénaire. Celle-ci avait installé une vingtaine d'applications de QR codes, de GIF et de PDF, qui lui envoyaient des pubs sans arrêt. Je les ai supprimées, j'ai défini une application par défaut pour les PDF, je lui ai montré comment scanner un QR code et j'ai retiré les bloatwares de Samsung. Retours positifs.
