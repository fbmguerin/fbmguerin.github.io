---
title: Februus, une station blanche libre
date: 2026-10-16
tags:
  - cv
  - stage
  - linux
  - ia
resume: La station blanche libre que j'ai conçue pendant mon stage au SIDSIC de la Moselle, avec des agents IA.
draft: false
epingle: false
---

Pendant mon stage au [SIDSIC de la Moselle](/articles/stage-sidsic/), la station blanche de la préfecture ne fonctionnait pas. On m'a demandé d'en créer une. En deux semaines, j'ai conçu Februus, une station blanche libre ([GitHub](https://github.com/fbmguerin/februus), licence MIT).

Sous le capot : Debian 13 minimal, Python, ClamAV, udisks2, USBGuard, et une interface web dans Firefox en mode kiosque.

## Comment ça marche (en gros)

L'agent branche sa clé, la station fait le reste et affiche un verdict : vert (clé utilisable), orange (utilisable avec prudence) ou rouge (clé à apporter au SI). Dans le doute, rouge.

1. Le branchement. USBGuard n'accepte que les périphériques de stockage. Un clavier, un hub ou une fausse clé (BadUSB) est bloqué, et l'écran prévient l'agent. Une seule clé à la fois.
2. L'inspection. Avant de lire le moindre fichier, une clé capable de démarrer un ordinateur ou formatée autrement qu'en FAT32, exFAT ou NTFS donne rouge : les agents ne sont pas censés avoir ça. Plusieurs partitions donnent orange.
3. Le montage, en lecture seule et sans droit d'exécution.
4. L'analyse. ClamAV vérifie les fichiers un par un. Un virus, une archive ou un PDF chiffré, un fichier de plus de 2 Go (trop gros pour ClamAV) ou une analyse qui échoue donnent rouge.
5. Le verdict. La pire couleur l'emporte. Une clé retirée avant la fin donne rouge, avec une alarme.

## L'IA écrit, je décide

Je n'ai presque pas écrit le code. Des agents IA (Claude Code) codaient en boucle à partir de mon cahier des charges. Moi, j'imposais les technos et les idées, je testais sur de vraies clés et je tranchais. Quand le projet a pris des proportions d'usine à gaz, j'ai décidé de simplifier.

## Bilan

À la fin du stage, Februus s'installait avec le guide et fonctionnait sans retouche. Il n'a pas été mis en service, et je ne continue pas le projet.
