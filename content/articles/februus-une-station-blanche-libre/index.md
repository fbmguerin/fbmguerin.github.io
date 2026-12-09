---
title: Februus, une station blanche libre
date: 2026-10-01
tags:
  - linux
  - stage
  - cv
draft: false
epingle: false
---

Pendant mon stage au [SIDSIC de la Moselle](/articles/stage-sidsic/), la station blanche de la préfecture ne fonctionnait pas. On m'a demandé d'en créer une. En deux semaines, j'ai conçu Februus, une station blanche libre ([GitHub](https://github.com/fbmguerin/februus), licence MIT).

Sous le capot : Debian 13 minimal, Python, ClamAV, udisks2, USBGuard, et une interface web dans Firefox en mode kiosque.

## Comment ça marche (en gros)

L'agent branche sa clé. Il n'a rien à faire : la station enchaîne les étapes et affiche un verdict vert (l'agent peut utiliser la clef), orange dont je ne suis plus certain de l'utilité (idem mais avec prudence) ou rouge (clef à apporter au SI). Dans le doute, rouge.

1. Le branchement. USBGuard n'accepte que les périphériques de stockage purs. Un clavier, un hub ou une fausse clé qui se fait passer pour un clavier (BadUSB), ... : rouge. Une seule clé à la fois.
2. L'inspection de la clé. Avant de lire le moindre fichier, Februus regarde la clé elle-même. Ces cas donnent rouge :
    - une clé capable de démarrer un ordinateur (ISO, partition de démarrage) : rouge, car elle peut contenir un système entier et de toute façon les agents de la préfecture ne sont pas censés avoir ça ;
    - plusieurs partitions : idem, les agents ne sont pas censés avoir une clef avec plusieurs partitions, donc rouge;
    - un système de fichiers autre que FAT32, exFAT ou NTFS : rouge, car les agents ne sont pas censés avoir autre chose que Windows ;
3. Le montage. La clé est montée en lecture seule, sans droit d'exécution.
4. L'analyse. ClamAV vérifie les fichiers un par un. Firefox affiche une barre de progression et l'heure de fin. Ces cas donnent rouge :
    - un virus détecté ;
    - une archive ou un PDF chiffré, car on ne peut pas voir ce qu'il y a dedans ;
    - un fichier de plus de 4 Go (limite de ClamAV, et les agents n'en ont de toute façon pas besoin) ;
    - un fichier illisible, une analyse trop longue...
5. Le verdict. La pire couleur l'emporte. Si l'agent retire sa clé avant la fin, c'est rouge, avec une alarme : une clé à moitié vérifiée n'est pas vérifiée. Avec un verdict rouge, l'agent n'utilise pas sa clé et l'apporte au support informatique.

Note : cela fait un moment que j'ai terminé ce projet, j'écris cet article de mémoire. Je n'ai pas vérifié quel verdict pour quel cas. Si ça vous intéresse, je vous encourage à voir sur GitHub.

## IA

Je n'ai rien écrit. J'ai tout fait avec Claude Code. Moi, j'imposais les technos et les idées, je testais sur de vraies clés et je tranchais.

Quand le projet a pris des proportions d'usine à gaz, j'ai décidé de simplifier : un seul service, aucune base de données, rien d'écrit sur la clé.

## Bilan

À la fin du stage, Februus s'installait avec le guide et fonctionnait sans aucune retouche sur une machine de test. Il n'a pas été mis en service, et je ne continue pas ce projet, car rien ne me motive à le faire.
