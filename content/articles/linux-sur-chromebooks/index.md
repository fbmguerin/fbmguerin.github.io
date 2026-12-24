---
title: Linux sur Chromebooks
date: 2026-05-01
tags:
  - cv
  - perso
  - linux
  - hardware
resume: postmarketOS et GBB flags sur un Chromebook ARM, et une tentative de coreboot sur un Chromebook Intel, finie avec un connecteur arraché.
draft: false
epingle: false
---

## Le Chromebook ARM

Un Acer Chromebook 314 (CB314-2HT, carte mère cozmo). C'est l'ordi des frangins. Ils voulaient lire des DVD avec, mais allez savoir pourquoi plus bas, ChromeOS ne permet pas d'en lire. Tout a été essayé, ne cherchez pas, on ne peut pas avec ce prétendu "système d'exploitation".

J'ai donc installé PostmarketOS.
Le CB314 n'y est cité que de manière lapidaire dans le [wiki](https://wiki.nura.eco/wiki/Acer_Chromebook_314_%28CB314-2H_/_CB314-2HT%29_%28google-cozmo%29), on doit utiliser le manuel et les fichiers d'une carte-mère générique, mais au final ça fonctionne très bien. Autonomie, écran, clavier... tout est reconnu, y compris les speakers qui étaient pourtant signalés HS.

### Les GBB flags

Pour utiliser Postmarket, j'avais besoin que le firmware du Chromebook reste en mode développeur. Oui, je suis resté sur le firmware d'origine, à savoir un coreboot dénaturé, il n'y a pas d'alternative pour les cartes ARM.

Problème : à chaque démarrage, il affiche un écran anxiogène qui propose de repasser en mode normal d'une simple pression sur la barre d'espace.

Solution : les GBB flags. J'ai trouvé :

- un flag bloque définitivement le retour en mode normal avec le clavier;
- un autre fait passer le temps d'attente sur cet écran de neuneu de looooooong à court. On ne peut malheureusement pas le supprimer complètement. Ça va, en vrai.

Pour les modifier, il faut lever la protection en écriture du firmware. Sur ce modèle, ça se fait en débranchant la batterie (alimenté avec le transformateur, je sais que Linux n'a pas besoin d'électricité pour tourner, mais il ne faut pas abuser, hein...).

Tout marche à merveille.
Seul bémol, le hardware est cheap.

## Le Chromebook Intel

Un ASUS Chromebook C423NA (EC0342), racheté 30 €. Hardware bien meilleur que l'ARM, et une bonne batterie. Ça aurait fait un PC de déplacement génial.

Le plan était de mettre coreboot, avec le firmware de MrChromebox, puis d'installer une distribution linux classique. J'avais tout regardé à l'époque, le plan était parfait.

Mais non. J'ai voulu, je ne sais plus pourquoi, retirer la batterie. J'ai arraché le connecteur de la batterie sur la CM.
Après coup, je me suis rendu compte que ma manip était inutile, il suffisait de brancher le chargeur. Le comble. Je n'ai pas pu creuser.

Comme je pensais qu'il valait le coup, j'ai acheté sur eBay une carte mère, 20 €. Elle est arrivée HS...


## Chrome OS

Comment dire... En bref c'est nul nul nul nul nul NUL.



- **Une date de péremption.** Chaque modèle a sa date de fin des mises à jour (AUE). Passé cette date, plus de correctifs, et le navigateur reste figé. En 2023, le rapport "Chromebook Churn" de l'US PIRG ([résumé chez iFixit](https://www.ifixit.com/News/74694/chromebook-churn-could-sink-school-budgets)) montrait des écoles américaines avec des piles de Chromebooks qui marchent encore, mais devenus des déchets parce qu'ils ont "expiré".
- **Pas de DVD.** Google n'a jamais payé la licence du décodage DVD vidéo. Un lecteur USB est reconnu, mais seulement pour lire des fichiers.
- **Un partitionnement LUNAIRE.** Une douzaine de partitions, dont le système en double (A/B), pour les mises à jour. Autant d'espace disque gaspillé sur des eMMC de 32 ou 64 Go.
- **Un troyen.** Tout passe par le compte Google, faut-il expliquer en quoi c'est une catastrophe ? En 2022, l'autorité danoise de protection des données a interdit les Chromebooks et Google Workspace dans les écoles de Helsingør, faute de garanties sur les transferts de données (interdiction suspendue depuis).
- **Le libre, mais en cage.** Crostini fait tourner Debian dans une VM, avec à peu près 0 accès au matériel. En tout cas, de mon expérience vous pourrez y installer VLC, mais il ne verra pas vos DVD.
- **Bientôt mort.** En mai 2026, Google a annoncé Googlebook OS, basé sur Android, qui remplace Chrome OS côté grand public.

Ah, oui, j'oubliais : ça sert à peu près à rien sans internet.

Merci à Claude d'avoir fait la corvée de collecter ces URLs.

## Conseil

Si vous achetez un Chromebook, faites-le uniquement s'il est sur la [liste de MrChromebox](https://docs.mrchromebox.tech/docs/supported-devices.html), ou alors celle de Libreboot. Là, c'est un bon plan : on peut avoir une machine récente sous coreboot pour pas cher.
