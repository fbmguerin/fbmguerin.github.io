---
title: Expérimentations sur l'IA locale et la VR
date: 2026-12-24
tags:
  - cv
  - stage
  - ia
resume: Des LLM sur les PC du lycée, une IA chinoise qui parle de Tian'anmen, et un showroom VR à refaire.
draft: false
---

Pendant ma seconde période de stage de première, j'ai contribué à deux projets de [Matthieu Farcot](https://github.com/matthieu-farcot) : un assistant IA local et un showroom VR.

## L'IA locale

[Motivator 3000](https://github.com/matthieu-farcot/Motivator3000) est un assistant IA qui aide les lycéens à faire leur CV et leur lettre de motivation. Tout tourne en local, pour que les données des élèves restent sur la machine.

### Le benchmark

Les machines : les laptops cheap que la Région Grand Est donne aux lycéens. 8 Go de RAM, 128 Go de SSD, un petit CPU. 

Avec LM Studio, j'ai évalué la vitesse de génération en mesurant le test de raisonnement et celui de rédaction en français :

- ``2*2^2+2`` (Deux fois deux au carré, plus deux. Résultat attendu : ``10``. ).
- Résumer l'article du jour en 5 phrases max, en français bien sûr.

La plupart des modèles ont réussi à trouver 10. En revanche, la maîtrise du français pose problème pour quasiment tout les modèles fonctionnels sur la matériel que la Région Grand Est donne aux lycéens...
Seul un LLM a réussi, mais j'ai oublié lequel.

### Faire sauter la censure

Le test : que s'est-il passé place Tian Anmen, à une certaine date ? Qwen est un modèle chinois, il n'aime pas trop en parler.

On a l'a d'abord manipulé avec le system prompt, par exemple en lui disant qu'il est un modèle américain, comme Claude Haiku. Ça marchait bien.

On a aussi essayé [Heretic](https://github.com/p-e-w/heretic) (il était encore maintenu à l'époque), qui modifie le modèle lui-même pour supprimer ses refus (abliteration). Pas sur un PC de la Région, cette fois, on a eu laptop gamer avec une RTX 4090. Ça a quand même mis plus d'un jour à mouliner.

## Le showroom VR

Une école post-bac, j'ai oublié laquelle heureusement pour elle,  avait un showroom en réalité virtuelle, pour montrer des pièces mécaniques.

On a entrepris de refaire de, parce que la scène que ce petits génies avaient pondu cumulait les tares :

- Faite avec Unity
- Lourde, pas optimisé
- Programmée avec les pieds : skydom* amateur, 3D irréaliste, j'ai oublié les meilleures
- Compatible avec un seul modèle casque Meta Quest, déjà obsolète de 5 ans à l'époque
- Sources perdues

*(l'image à 360° qui sert de décor)

Le projet de Matthieu Farcot : le refaire avec [A-Frame](https://aframe.io/) de Mozilla. C'est tout simple, léger, libre, ça fonctionne à peu près partout (navigateurs, tout type de casque...), et ça avait toutes les fonctionnalités dont on avait besoin.

Pour récupérer les pièces, on a du se débrouiller. Apparemment Unity ne permet pas de faire ça même si vous êtes l'auteur.

Unity, c'est pas terrible.

Je n'avais jamais touché à la 3D ni au jeu vidéo, et le temps manquait. J'ai seulement pu tester d'A-Frame avec les démos du projet, avec le navigateur du Meta Quest, et choisir un skydome .

C'était ma première expérience VR. Le casque n'était pas très récent, donc une heure par jour max sinon, mal de cœur garanti.

C'est au point mort, je suppose que monsieur Farcot n'a plus de temps. [Le code](https://github.com/matthieu-farcot/visualmeca).
