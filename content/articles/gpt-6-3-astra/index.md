---
title: Compilation de travaux réalisés avec GPT 6.3 Astra
date: 2026-12-15
tags:
  - perso
resume: Le 11 décembre 2026, OpenAI a sorti GPT-6.3 Astra. J'ai collecté une trentaine de vidéos sur 𝕏 et laissé Claude Opus 5.5 rédiger l'essentiel de cet article.
draft: false
epingle: false
---

Le 11 décembre 2026, OpenAI a sorti GPT-6.3 Astra. J'ai collecté une trentaine de vidéos sur [𝕏](https://x.com/) (ex-[Twitter](https://twitter.com/), est-il encore nécessaire de le préciser quatre ans après le rachat par Musk ?) et laissé Claude Opus 5.5 rédiger l'essentiel de cet article.

J'ai suivi la sortie de près. Pendant quatre jours, j'ai mis de côté tous les tweets qui montraient une vidéo faite par Astra ou avec lui. Ça fait la trentaine de démos qui suivent : des jeux, de la 3D, des démos de quelques kilo-octets, des clips, et même un [PCB](https://fr.wikipedia.org/wiki/Circuit_imprim%C3%A9) (les cartes électroniques vertes, vous voyez ?).

Je ne voulais pas en faire une simple compil. J'ai donc chargé Claude de classer les vidéos selon ce qu'Astra a produit, et quand c'était annoncé, j'ai relevé les temps et les coûts.

Une précaution avant de commencer : presque tout ce qui suit vient de ce que disent les auteurs eux-mêmes. Je n'ai rien pu vérifier, sauf ce qui a été publié en open source. Claude a signalé les zones d'ombre.

## L'annonce : une vidéo faite par Astra lui-même

{{< video src="14-openai.mp4" poster="14-openai.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/OpenAI/status/2131466959531442389/video/1)

D'après [OpenAI](https://x.com/OpenAI/status/2131466959531442389), Astra a réalisé sa vidéo de lancement de bout en bout : la Terre, un centre de données, une baleine, des wingsuits, une F1. Sauf que certains plans ont l'air photoréalistes, et OpenAI ne dit pas ce qui vient du code et ce qui vient d'un modèle vidéo. « De bout en bout », c'est vague.

***

{{< video src="15-leploutos-1.mp4" poster="15-leploutos-1.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/leploutos/status/2131752678258602409/video/1)

[Le PLOUTOS](https://x.com/leploutos/status/2131752678258602409) a refait l'exercice avec trois modèles et la même consigne : un film de lancement de 30 secondes pour « NOVA », une IA fictive. Un seul fichier HTML par modèle, rendu image par image, sans retouche.

| Modèle | Temps | Tokens | Coût |
| --- | --- | --- | --- |
| GPT-6.3 Astra | 7 min 34 | 25 900 | environ 1 $ |
| Gemini 4 Neon | 4 min 32 | 43 100 | environ 0,65 $ |
| Claude Fable 5.2 | 40 min 29 | 119 300 | 4,78 $ |

Son verdict : Astra a la meilleure direction artistique, Fable coûte cher (il a « réfléchi » 86 000 tokens avant de pondre la première ligne, et rendu trois réponses vides), Neon a le meilleur rapport qualité-prix. C'est la seule comparaison chiffrée du lot.

## Les jeux

{{< video src="07-tokengremlin.mp4" poster="07-tokengremlin.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/TokenGremlin/status/2131553197080576035/video/1)

[Token Gremlin](https://x.com/TokenGremlin/status/2131553197080576035) se balade à vélo entre les tournesols, les moulins et un lac. Annoncé : 1 h 11 de travail, un seul fichier HTML de moins de 15 Mo, aucune ressource externe.

***

{{< video src="30-tokengremlin.mp4" poster="30-tokengremlin.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/TokenGremlin/status/2132062028676112460/video/1)

Deux jours plus tard, [le même](https://x.com/TokenGremlin/status/2132062028676112460) remet ça : une course dans une ville cyberpunk sous la pluie. Deux consignes, 1 h 02, 3,6 % de son forfait Pro à 200 $. Astra a écrit les scripts Python qui génèrent dix projets Blender : des voitures de plus de 112 000 triangles avec un pilote qui tient le volant, une physique à 120 Hz, des sons synthétisés en direct. Le tout pèse 9,99 Mo.

***

{{< video src="32-vinceflibustier.mp4" poster="32-vinceflibustier.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/vinceflibustier/status/2132208081438163182/video/1)

[Vincent Flibustier](https://x.com/vinceflibustier/status/2132208081438163182) (le fondateur de NordPresse) a demandé un jeu satirique sur « les retraites géantes des boomers » : il faut les prévenir qu'ils vont toucher 50 € de moins par mois. Livraison à vélo, service au resto, danse, boss : le jeu et sa bande-annonce auraient été faits en moins d'une heure. Il est [jouable en ligne](https://vincentflibustier.com/retraitesgeantes/), et c'est le seul jeu en français du lot.

***

{{< video src="02c-davis7.mp4" poster="02c-davis7.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/davis7/status/2131482133311238498/video/1)

[Ben Davis](https://x.com/davis7/status/2131482133311238498) montre le premier jet d'un jeu de tir dans un donjon, jouable à trois, avec compétences, ennemis et boss. Démo promise « ce week-end ». Dans le même fil : [un environnement 3D jouable](https://x.com/davis7/status/2131482135051792578), en images seulement.

## La démoscène : faire beaucoup avec presque rien

Des programmes minuscules qui génèrent l'image et le son. Ici, c'est la taille qui compte.

{{< video src="08-janekm.mp4" poster="08-janekm.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/janekm/status/2131509568417284606/video/1)

Commençons par le plus petit : [4 Kio](https://x.com/janekm/status/2131509568417284606). La Terre, l'océan au coucher du soleil, une ville. C'est simple, mais tout tient dans 4 096 octets.

***

{{< video src="03-0x00b1.mp4" poster="03-0x00b1.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/0x00B1/status/2131492760255369600/video/1)

64 Kio en assembleur ARM pour un Mac M5, réussis du premier coup d'après [Allen Goodman](https://x.com/0x00B1/status/2131492760255369600). Pour lui, Astra est le premier modèle qui écrit l'assembleur mieux que lui.

***

{{< video src="28-goodside.mp4" poster="28-goodside.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/goodside/status/2132004419512549836/video/1)

La plus folle : [Riley Goodside](https://x.com/goodside/status/2132004419512549836) annonce un exécutable Linux de 16 Kio écrit octet par octet, sans assembleur ni compilateur. Astra a donc écrit directement le code machine, avec un moteur 3D à 524 288 particules par image et un synthé stéréo. Invérifiable sans le fichier, mais si c'est vrai, c'est la démo la plus impressionnante du lot.

***

{{< video src="19-kezzardrix.mp4" poster="19-kezzardrix.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/Kezzardrix/status/2131645116062515416/video/1)

[神田竜](https://x.com/Kezzardrix/status/2131645116062515416) a demandé, « comme un benchmark », un morceau de musique et un homme déprimé qui danse, en C++ et GLSL, manipulable en temps réel. Le résultat ressemble à une gravure animée. La plus étrange du lot, et peut-être la plus artistique.

***

{{< video src="06-studio-yebisu.mp4" poster="06-studio-yebisu.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/studio_yebisu/status/2131579293029597259/video/1)

Un petit film japonais contemplatif (rizière, gare de campagne, lucioles), tout en C++, sans aucune image réelle : 19 plans, 32,4 millions de polygones, 1 h 07. L'avis de [StudioYebisu](https://x.com/studio_yebisu/status/2131579293029597259) : « l'époque de Three.js est finie, place au C++ ».

***

{{< video src="33-gokayfem.mp4" poster="33-gokayfem.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/gokayfem/status/2132155118778757339/video/1)

[gokaygokay](https://x.com/gokayfem/status/2132155118778757339) a écrit 1 000 shaders animés en 24 heures, et chaque plan de la vidéo est du code. Tout est en open source ([glsl-studies](https://github.com/gokayfem/glsl-studies) et [shader-skills](https://github.com/gokayfem/shader-skills)) : c'est le seul projet de la liste qu'on peut vérifier ligne par ligne.

## La 3D écrite en code

Astra ne dessine pas : il écrit le code qui construit la scène, ou il pilote Blender.

{{< video src="04-sharifshameem.mp4" poster="04-sharifshameem.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/sharifshameem/status/2131470229683548483/video/1)

Les bains Sutro de San Francisco, détruits par un incendie en 1966. D'après [Sharif Shameem](https://x.com/sharifshameem/status/2131470229683548483), Astra a retrouvé les plans et des centaines de photos d'époque pour les reconstruire dans Blender. « Historiquement exact », dit-il. Pour l'allure générale, sans doute. Le détail, personne ne l'a vérifié.

***

{{< video src="11-korodesign.mp4" poster="11-korodesign.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/korodesign/status/2131615964735348974/video/1)

Une main humaine modélisée uniquement en code et affichée avec Three.js, par [KORO](https://x.com/korodesign/status/2131615964735348974). Les mains, c'est le point faible historique des IA d'image : le test est bien choisi.

***

{{< video src="09-petergostev-1.mp4" poster="09-petergostev-1.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/petergostev/status/2131487507871322476/video/1)

{{< video src="09-petergostev-2.mp4" poster="09-petergostev-2.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/petergostev/status/2096264296099459079/video/1)

[Peter Gostev](https://x.com/petergostev/status/2131487507871322476) reproduit un plan d'une keynote Apple, où Craig Federighi court dans les couloirs, avec l'original et la copie en écran partagé. La première vidéo est faite avec Astra 6.3 en C++. La seconde est sa tentative précédente, étiquetée « GPT-6-Astra + Blender ». Regardez l'écart.

***

{{< video src="12-chrisgpt.mp4" poster="12-chrisgpt.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/ChrisGPT/status/2131645663578653095/video/1)

[Chris](https://x.com/ChrisGPT/status/2131645663578653095) a fait construire WALL·E dans Blender : 84 maillons de chenille, un compacteur qui marche, 24 lamelles d'iris. Mais l'équipe a ajouté des scans de gravier et de vraies textures de rouille. Et les 30 $ annoncés ne couvrent que le rendu sur dix RTX PRO 6000 : ni l'abonnement, ni le temps passé par les humains.

***

{{< video src="31-ehuanglu.mp4" poster="31-ehuanglu.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/EHuanglu/status/2132033447434895560/video/1)

Le village de Konoha (Naruto) en 7 heures, par [el.cine](https://x.com/EHuanglu/status/2132033447434895560) : la falaise des Hokage, le pont rouge, l'échoppe de ramen. Les outils ne sont pas précisés.

***

{{< video src="26-samuelalbanie.mp4" poster="26-samuelalbanie.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/SamuelAlbanie/status/2131538096718332321/video/1)

[Samuel Albanie](https://x.com/SamuelAlbanie/status/2131538096718332321) a fait modéliser Granary Square, à Londres, à partir d'OpenStreetMap : 9 minutes, musique comprise. La nuit, une baleine lumineuse apparaît, et l'auteur ne sait pas d'où elle sort. Astra a pris des initiatives.

***

{{< video src="02-davis7.mp4" poster="02-davis7.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/davis7/status/2131482130106773628/video/1)

Le début du [fil de Ben Davis](https://x.com/davis7/status/2131482130106773628) : une bande-annonce de science-fiction, « un concept très précoce pour quelque chose de beaucoup plus gros ». Les outils ne sont pas précisés.

***

{{< video src="02b-davis7.mp4" poster="02b-davis7.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/davis7/status/2131482131755131341/video/1)

[La suite du fil](https://x.com/davis7/status/2131482131755131341) : une flotte spatiale dont chaque élément aurait été créé de zéro.

***

{{< video src="17-roach998664.mp4" poster="17-roach998664.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/roach998664/status/2131758099224789274/video/1)

[Jonny](https://x.com/roach998664/status/2131758099224789274) a demandé un portrait de Sam Altman fait de 10 000 visages de Thibault Sottiaux, de chez OpenAI. On voit une vraie petite appli d'édition d'image, mais le tweet ne dit pas si c'est Astra qui l'a codée.

## La vidéo sans caméra

Des clips et du motion design rendus à partir de code, pas filmés.

{{< video src="05-rohit3a.mp4" poster="05-rohit3a.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/rohit3a/status/2131487814206493130/video/1)

[rohit](https://x.com/rohit3a/status/2131487814206493130) a demandé à Astra son propre clip de présentation, réussi du premier coup. Au programme : un trône, et des cartes de tarot où Claude et Gemini sont barrés ou réduits à des pions. Astra n'est pas modeste.

***

{{< video src="16-finnardley.mp4" poster="16-finnardley.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/finnardley/status/2131719018994139469/video/1)

Un trou noir d'un millimètre, expliqué dans un style copié presque trait pour trait sur celui de Kurzgesagt. Pour [Finn](https://x.com/finnardley/status/2131719018994139469) : « une seule consigne, zéro vidéo IA », et la même qualité que l'original. Son tweet fait aussi la pub de son plugin.

***

{{< video src="20-ydmdv.mp4" poster="20-ydmdv.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/ydmdv/status/2131747260471922905/video/1)

« Le motion design est mort. Le graphisme est mort. L'IA les a tués. Alors pourquoi ça nous touche encore ? » Quand on demande à [Yarik](https://x.com/ydmdv/status/2131747260471922905) si ça s'est fait en une seule consigne, il répond « Haha ». Donc non.

***

{{< video src="10-toyxyz3.mp4" poster="10-toyxyz3.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/toyxyz3/status/2131669576094249384/video/1)

Un timelapse de dessin, de l'esquisse à la couleur, calques compris, posté par [toyxyz](https://x.com/toyxyz3/status/2131669576094249384). Sauf que personne n'a dessiné : Astra imite le travail d'un illustrateur. 7,9 millions de vues.

***

{{< video src="13-arealhumantony-1.mp4" poster="13-arealhumantony-1.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/arealhumantony/status/2131539312542114103/video/1)

{{< video src="13-arealhumantony-2.mp4" poster="13-arealhumantony-2.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/MatthewBerman/status/2131483662709592168/video/1)

La consigne : « fais la vidéo la plus AI-slop possible ». La première vidéo est celle d'[a Tony](https://x.com/arealhumantony/status/2131539312542114103) : un chaton en pleurs qui finit roi. La seconde est l'originale de [Matthew Berman](https://x.com/MatthewBerman/status/2131483662709592168) : la pub d'une « eau IA » à 99 $ par mois, « 300 % plus mouillée ». C'est drôle, et c'est sans doute le plus lucide du lot.

## Astra chef d'orchestre d'autres IA

Ici, Astra s'appuie sur des moteurs 3D ou d'autres IA d'image et de vidéo. Difficile de dire ce qu'il a fait lui-même.

{{< video src="21-xikhar.mp4" poster="21-xikhar.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/xikhar/status/2131710174582960467/video/1)

Une ville futuriste, avec voitures et passants, en 12 heures avec Unreal, fal et Blender, par [Shikhar](https://x.com/xikhar/status/2131710174582960467). 13,2 millions de vues : la plus vue après celle d'OpenAI.

***

{{< video src="27-h4nkdog.mp4" poster="27-h4nkdog.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/h4nkdog/status/2131838661339529245/video/1)

Astra en directeur artistique, selon [Hank](https://x.com/h4nkdog/status/2131838661339529245) : le concept art vient de Midjourney 9, Astra l'a choisi et monté en passant par fal.

***

{{< video src="34-socialwithaayan.mp4" poster="34-socialwithaayan.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/socialwithaayan/status/2132460956869705833/video/1)

Ronflex et Tortank qui se battent dans Paris, « comme dans un film hollywoodien à 200 millions de dollars » d'après [Muhammad Ayan](https://x.com/socialwithaayan/status/2132460956869705833). Les images viennent de Seedance 2.5, un modèle vidéo : Astra n'en a sans doute rendu aucune.

## Le monde physique

{{< video src="18-kellyv-ai.mp4" poster="18-kellyv-ai.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/Kellyv_ai/status/2131740127005483303/video/1)

Le routage d'un PCB dense et multicouche : 564 composants, 9 627 segments de piste, 1 450 vias. D'après [KellyV](https://x.com/Kellyv_ai/status/2131740127005483303), il lui avait fallu un mois avec GPT-5.6, et presque une journée avec Astra. Reste à voir la carte fabriquée, et qu'elle marche.

***

{{< video src="29-josegarciaor.mp4" poster="29-josegarciaor.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/josegarciaor/status/2132056423597322548/video/1)

[José Carlos](https://x.com/josegarciaor/status/2132056423597322548) a demandé à Astra de détecter les mouvements avec les seules ondes Wi-Fi de ses ESP32, sans caméra ni capteur. Il bouge la main, l'écran réagit. Pas spectaculaire, mais c'est la démo la plus concrète.

## Les comparaisons

{{< video src="25-0chob.mp4" poster="25-0chob.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/0chob/status/2131729096291889653/video/1)

Même consigne pour Astra et Claude Fable 5.2 chez [Ochob](https://x.com/0chob/status/2131729096291889653) : un rallye de nuit sur une route gelée, puis sur un lac, en Three.js. Fable s'en sort bien, mais il préfère les rochers, la neige et le brouillard d'Astra.

***

{{< video src="24-ennoiavectra-2.mp4" poster="24-ennoiavectra-2.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/flavioAd/status/1988697264869769411/video/1)

{{< video src="24-ennoiavectra-1.mp4" poster="24-ennoiavectra-1.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/EnnoiaVectra/status/2131751599089537352/video/1)

Le « test de l'hexagone » : des balles qui rebondissent dans des hexagones qui tournent, un classique. La première vidéo est [la version de GPT-5.1](https://x.com/flavioAd/status/1988697264869769411). La seconde est [la mise à jour](https://x.com/EnnoiaVectra/status/2131751599089537352) demandée à Astra, qui part en trou noir et en planètes.

***

{{< video src="22-vinceflibustier.mp4" poster="22-vinceflibustier.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/vinceflibustier/status/2131845088149995909/video/1)

La même idée de jeu de sous-marin à sept mois d'écart : GPT-5.5 en mai 2026, Astra en décembre. [Vincent Flibustier](https://x.com/vinceflibustier/status/2131845088149995909) relaie ici des vidéos de @theo. L'écart est énorme.

Aucune de ces comparaisons ne suit un vrai protocole, et chacun publie surtout les duels que son modèle préféré a gagnés. La plus sérieuse reste celle de Le PLOUTOS, tout en haut.

## Les chiffres annoncés

| Démo | Temps annoncé | Autre chiffre |
| --- | --- | --- |
| Course cyberpunk (30) | 1 h 02 | 2 consignes, 3,6 % du forfait Pro, 9,99 Mo |
| Village à vélo (07) | 1 h 11 | moins de 15 Mo |
| Retraites géantes (32) | moins d'1 h | jeu + bande-annonce |
| Film japonais (06) | 1 h 07 | 19 plans, 32,4 millions de polygones |
| Granary Square (26) | 9 min | musique comprise |
| Village de Naruto (31) | 7 h |  |
| Ville futuriste (21) | 12 h | avec Unreal, fal, Blender |
| 1 000 shaders (33) | 24 h | open source |
| WALL·E (12) |  | rendu : 30 $ sur 10 RTX PRO 6000 |
| Carte électronique (18) | presque 1 jour | contre 1 mois avec GPT-5.6 |
| Démo en code machine (28) |  | 16 Kio |
| Démo en assembleur ARM (03) |  | 64 Kio |
| Démo de 4 Kio (08) |  | 4 Kio |

De 9 minutes à 24 heures. Mais chacun compte à sa façon : les 30 $ de WALL·E ne couvrent que le rendu, et les 12 heures de la ville futuriste sont celles de quelqu'un qui maîtrise déjà Unreal.

## Pour finir

{{< video src="01-miles-mazy.mp4" poster="01-miles-mazy.webp" >}}

[Pleine qualité sur 𝕏](https://x.com/miles_mazy/status/2131590614877970798/video/1)

Sans commentaire ^^. Moi, je n'ai hélas pas les moyens de changer de crèmerie tous les quinze jours...
