---
title: 'GPT-6.3 Astra : trois jours de démos, décortiquées'
date: 2026-12-15
tags:
  - perso
resume: Le 11 décembre 2026, OpenAI sort GPT-6.3 Astra. J'ai suivi ça sur X.com, collecté une trentaine de vidéos et laissé Claude Opus 5.5 rédiger cet article. Il n'y a aucune correction.
draft: false
epingle: false
---

les quatre jours qui ont suivi et rassemblé une trentaine de démos. Ce qu'elles montrent vraiment, ce qu'elles coûtent, et ce qui reste flou.Le 11 décembre 2026, OpenAI a sorti GPT-6.3 Astra. Le tweet d'annonce tenait en une phrase : le modèle « peut construire de bout en bout des choses qu'aucun modèle ne pouvait faire avant. Y compris cette vidéo ».

J'ai suivi la sortie de près. Pendant quatre jours, du 11 au 14 décembre, j'ai mis de côté tous les tweets qui montraient une vidéo faite par Astra ou avec lui. Ça fait une trentaine de démos : des jeux, de la 3D, des démos de quelques kilo-octets, des clips, et même une carte électronique.

Je ne voulais pas en faire une simple compil. J'ai donc classé les vidéos selon ce qu'Astra produit vraiment, et j'ai relevé les temps et les coûts annoncés.

Une précaution avant de commencer : presque tout ce qui suit vient de ce que disent les auteurs eux-mêmes. Je n'ai rien pu vérifier, sauf ce qui a été publié en open source. Quand un point est flou, je le signale.

## L'annonce : une vidéo faite par le modèle lui-même

{{< video src="14-openai.mp4" poster="14-openai.webp" >}}

La vidéo de lancement d'[OpenAI](https://x.com/OpenAI/status/2131466959531442389) montre la Terre vue de l'espace, un centre de données, une baleine, des poissons dessinés qui prennent vie, des wingsuits et une F1 aux couleurs d'Astra. D'après OpenAI, c'est Astra qui l'a réalisée de bout en bout.

Le problème, c'est que certains plans ont l'air photoréalistes. OpenAI ne dit pas ce qui a été écrit en code et ce qui vient d'un modèle de génération vidéo. « De bout en bout », ça peut vouloir dire beaucoup de choses.

{{< video src="15-leploutos-1.mp4" poster="15-leploutos-1.webp" >}}

[Le PLOUTOS](https://x.com/leploutos/status/2131752678258602409) a eu la bonne idée de refaire l'exercice. Il a donné la même consigne à trois modèles : un film de lancement de 30 secondes pour « NOVA », un modèle d'IA inventé, avec au moins six scènes, de la typo animée, de la 3D et le logo à la fin. Un seul fichier HTML par modèle, rendu image par image, sans retouche.

| Modèle | Temps | Tokens | Coût |
| --- | --- | --- | --- |
| GPT-6.3 Astra | 7 min 34 | 25 900 | environ 1 $ |
| Gemini 4 Neon | 4 min 32 | 43 100 | environ 0,65 $ |
| Claude Fable 5.2 | 40 min 29 | 119 300 | 4,78 $ |

Son verdict : Astra a la meilleure direction artistique, Fable coûte cher (il a « réfléchi » 86 000 tokens avant d'écrire une ligne et a rendu trois réponses vides), Neon a le meilleur rapport qualité-prix. C'est la seule comparaison chiffrée de tout le lot.

## Les jeux

C'est là que les démos impressionnent le plus, parce qu'on peut y jouer.

{{< video src="07-tokengremlin.mp4" poster="07-tokengremlin.webp" >}}

[Token Gremlin](https://x.com/TokenGremlin/status/2131553197080576035) se balade à vélo dans des champs de tournesols, entre des moulins et un lac. Annoncé : 1 h 11 de travail, un monde 3D qui tourne dans le navigateur, dans un seul fichier HTML de moins de 15 Mo, sans aucune ressource externe.

{{< video src="30-tokengremlin.mp4" poster="30-tokengremlin.webp" >}}

Deux jours plus tard, [le même auteur](https://x.com/TokenGremlin/status/2132062028676112460) remet ça avec un jeu de course dans une ville cyberpunk sous la pluie. C'est le tweet le plus détaillé du lot : deux consignes seulement, 1 h 02 de travail, 3,6 % de son forfait Pro à 200 $. Astra a écrit des scripts Python qui ont généré dix projets Blender. Chaque voiture fait plus de 112 000 triangles, avec un pilote dont les bras suivent le volant, une physique à 120 Hz, et des sons de moteur, de pluie et de trains synthétisés en direct. Le tout pèse 9,99 Mo.

Ces deux jeux sont jouables, ce qui en fait des démos qu'on peut au moins tester soi-même.

{{< video src="32-vinceflibustier.mp4" poster="32-vinceflibustier.webp" >}}

[Vincent Flibustier](https://x.com/vinceflibustier/status/2132208081438163182) a demandé un jeu satirique sur « les retraites géantes des boomers ». Le but : les prévenir qu'ils vont toucher 50 € de moins par mois. Il y a de la livraison à vélo, un service au restaurant, une danse et des boss. Le jeu et sa bande-annonce ont été faits en moins d'une heure, d'après lui, et le jeu est [jouable en ligne](https://vincentflibustier.com/retraitesgeantes/). C'est le seul jeu en français du lot, et le seul qui soit satirique.

{{< video src="02c-davis7.mp4" poster="02c-davis7.webp" >}}

[Ben Davis](https://x.com/davis7/status/2131482133311238498) montre un premier jet d'un projet plus gros : un jeu de tir dans un donjon, avec une interface complète, des compétences, des ennemis et des boss, jouable à trois. Il espère sortir une démo jouable le week-end suivant. Dans le même fil, il montre [un environnement 3D](https://x.com/davis7/status/2131482135051792578) jouable, en images seulement.

## La démoscène : faire beaucoup avec presque rien

La démoscène, ce sont des programmes minuscules qui génèrent à la fois l'image et le son. Ici, la taille du programme compte plus que le rendu.

{{< video src="08-janekm.mp4" poster="08-janekm.webp" >}}

Commençons par le plus petit : [4 Kio](https://x.com/janekm/status/2131509568417284606). La Terre vue de l'espace, un survol de l'océan au coucher du soleil, puis une ville. Le rendu est simple, mais tout tient dans 4 096 octets.

{{< video src="03-0x00b1.mp4" poster="03-0x00b1.webp" >}}

[Allen Goodman](https://x.com/0x00B1/status/2131492760255369600) dit qu'Astra est le premier modèle à écrire de l'assembleur mieux que lui. Sa démo fait 64 Kio, elle est écrite entièrement en assembleur ARM pour un Mac M5, et elle aurait été réussie du premier coup. Elle se termine sur le logo d'OpenAI.

{{< video src="28-goodside.mp4" poster="28-goodside.webp" >}}

La plus folle techniquement est celle de [Riley Goodside](https://x.com/goodside/status/2132004419512549836). Une minute de démo dans un exécutable Linux de 16 Kio, écrit octet par octet, sans assembleur ni compilateur. Astra a donc écrit directement le code machine. Elle contient un moteur 3D qui calcule 524 288 particules par image et un synthétiseur stéréo. Impossible à vérifier sans le fichier, mais si c'est vrai, c'est la démo la plus impressionnante de la liste.

{{< video src="19-kezzardrix.mp4" poster="19-kezzardrix.webp" >}}

[神田竜](https://x.com/Kezzardrix/status/2131645116062515416) a donné une consigne vague, « comme un benchmark » : composer un morceau et faire danser un homme déprimé, en C++ et GLSL, avec un rendu qu'on peut manipuler en temps réel. Le résultat ressemble à une gravure animée en noir et blanc. C'est la démo la plus étrange du lot, et peut-être la plus artistique.

{{< video src="06-studio-yebisu.mp4" poster="06-studio-yebisu.webp" >}}

[StudioYebisu](https://x.com/studio_yebisu/status/2131579293029597259) montre un petit film japonais contemplatif : rizière, fontaine en bambou, gare de campagne, lucioles. Tout est en C++, sans aucune image réelle : 19 plans, environ 32,4 millions de polygones, 1 h 07 de travail. Son commentaire : « l'époque de Three.js est finie, place au C++ ».

{{< video src="33-gokayfem.mp4" poster="33-gokayfem.webp" >}}

[gokaygokay](https://x.com/gokayfem/status/2132155118778757339) a écrit 1 000 shaders animés avec Astra en 24 heures : ferrofluide, bois, origami, paysages, vase en céramique. Chaque plan de la vidéo est du code. Surtout, il a tout publié en open source ([glsl-studies](https://github.com/gokayfem/glsl-studies) et [shader-skills](https://github.com/gokayfem/shader-skills)). C'est le seul projet de cette liste qu'on peut vérifier ligne par ligne.

## La 3D écrite en code

Ici, Astra ne dessine pas : il écrit le code qui construit la scène, ou il pilote Blender.

{{< video src="04-sharifshameem.mp4" poster="04-sharifshameem.webp" >}}

[Sharif Shameem](https://x.com/sharifshameem/status/2131470229683548483) a fait reconstituer les bains Sutro de San Francisco, détruits par un incendie en 1966. Il n'en reste presque pas d'images animées, mais Astra aurait retrouvé les plans d'origine et des centaines de vieilles photos pour reconstruire la scène dans Blender. L'auteur dit qu'elle est « historiquement exacte ». Je le crois volontiers sur l'allure générale, mais personne n'a vérifié le détail.

{{< video src="11-korodesign.mp4" poster="11-korodesign.webp" >}}

[KORO](https://x.com/korodesign/status/2131615964735348974) montre une main humaine modélisée uniquement en code, affichée avec Three.js, sans Blender. Les mains sont le point faible historique des IA d'image. Ici, la main est comparée à la photo de référence et montrée en fil de fer. C'est un petit test, mais il est bien choisi.

{{< video src="09-petergostev-1.mp4" poster="09-petergostev-1.webp" >}}

{{< video src="09-petergostev-2.mp4" poster="09-petergostev-2.webp" >}}

[Peter Gostev](https://x.com/petergostev/status/2131487507871322476) reproduit un plan d'une keynote Apple, où Craig Federighi court et saute dans les couloirs, avec l'original et la copie en écran partagé. La première vidéo est faite avec Astra 6.3 en C++. La seconde est sa tentative précédente, étiquetée « GPT-6-Astra + Blender ». Mettre les deux côte à côte montre l'écart d'une version à l'autre.

{{< video src="12-chrisgpt.mp4" poster="12-chrisgpt.webp" >}}

[Chris](https://x.com/ChrisGPT/status/2131645663578653095) a fait construire WALL·E dans Blender, avec 84 maillons de chenille, un compacteur qui fonctionne et 24 lamelles d'iris dans les yeux. Mais en lisant bien, l'équipe a ajouté des scans de gravier en 4K et de vraies textures de rouille. Le rendu en 4K a tourné sur dix cartes RTX PRO 6000, pour un coût annoncé de 30 $. Ce chiffre ne couvre que le calcul du rendu : il ne compte ni l'abonnement, ni le temps passé par les humains.

{{< video src="31-ehuanglu.mp4" poster="31-ehuanglu.webp" >}}

[el.cine](https://x.com/EHuanglu/status/2132033447434895560) a reconstruit le village de Konoha, de Naruto, en 7 heures : la falaise des Hokage, le pont rouge, l'échoppe de ramen. Le tweet ne dit pas avec quels outils.

{{< video src="26-samuelalbanie.mp4" poster="26-samuelalbanie.webp" >}}

[Samuel Albanie](https://x.com/SamuelAlbanie/status/2131538096718332321) a fait modéliser Granary Square, à Londres, à partir des données d'OpenStreetMap, avec ses fontaines au sol. La nuit, une baleine lumineuse apparaît au-dessus. 9 minutes en tout, musique comprise. L'auteur lui-même ne sait pas d'où sort la baleine. On dirait un détail qu'Astra a ajouté de lui-même.

{{< video src="02-davis7.mp4" poster="02-davis7.webp" >}}

Le premier tweet du [fil de Ben Davis](https://x.com/davis7/status/2131482130106773628) est une bande-annonce de science-fiction : des vaisseaux, un personnage en armure, une ville en flammes. C'est « un concept très précoce pour quelque chose de beaucoup plus gros ». Les outils ne sont pas précisés.

{{< video src="02b-davis7.mp4" poster="02b-davis7.webp" >}}

Dans [le même fil](https://x.com/davis7/status/2131482131755131341), une flotte spatiale au-dessus d'une planète, dont chaque élément aurait été créé de zéro.

{{< video src="17-roach998664.mp4" poster="17-roach998664.webp" >}}

[Jonny](https://x.com/roach998664/status/2131758099224789274) a demandé un portrait de Sam Altman fait avec 10 000 copies du visage de Thibault Sottiaux, de chez OpenAI. On voit une vraie petite appli d'édition d'image, avec un bouton pour créer un « tampon » et un autre pour remplir le canevas. Le tweet ne dit pas si c'est Astra qui a codé l'appli.

## La vidéo sans caméra

Des clips et du motion design, rendus à partir de code et pas filmés.

{{< video src="05-rohit3a.mp4" poster="05-rohit3a.webp" >}}

[rohit](https://x.com/rohit3a/status/2131487814206493130) a demandé à Astra de faire son propre clip de présentation. Résultat : un personnage sombre sur un trône, et des cartes de tarot où Claude et Gemini sont barrés, ou réduits à des pions. Fait du premier coup, d'après l'auteur. Astra n'est pas modeste.

{{< video src="16-finnardley.mp4" poster="16-finnardley.webp" >}}

[Finn](https://x.com/finnardley/status/2131719018994139469) a produit une vidéo de vulgarisation sur un trou noir d'un millimètre, dans un style copié presque trait pour trait sur celui de Kurzgesagt. Il annonce « une seule consigne, zéro vidéo IA », et trouve « délirant » de penser que ce n'est pas la même qualité que l'original. Son tweet renvoie aussi vers son site pour récupérer sa méthode.

{{< video src="20-ydmdv.mp4" poster="20-ydmdv.webp" >}}

[Yarik](https://x.com/ydmdv/status/2131747260471922905) en fait un petit manifeste : « Le motion design est mort. Le graphisme est mort. L'IA les a tués. Alors pourquoi ça nous touche encore ? » Et à la question « une seule consigne ? », il répond : « Haha ». Autrement dit, il y a eu beaucoup d'allers-retours.

{{< video src="10-toyxyz3.mp4" poster="10-toyxyz3.webp" >}}

[toyxyz](https://x.com/toyxyz3/status/2131669576094249384) montre un timelapse de dessin : un personnage d'anime passe de l'esquisse à la couleur, pendant qu'un panneau de calques se remplit à côté. Sauf que personne n'a dessiné : Astra simule le travail d'un illustrateur. C'est la troisième vidéo la plus vue de ma liste, avec 7,9 millions de vues.

{{< video src="13-arealhumantony-1.mp4" poster="13-arealhumantony-1.webp" >}}

{{< video src="13-arealhumantony-2.mp4" poster="13-arealhumantony-2.webp" >}}

La consigne, reprise de Matthew Berman, était : « fais la vidéo la plus AI-slop possible ». [Astra s'exécute](https://x.com/arealhumantony/status/2131539312542114103) : un chaton en pleurs qui devient roi, puis la pub d'une « eau IA » à 99 $ par mois, « 300 % plus mouillée ». C'est drôle, et c'est sans doute la vidéo la plus lucide du lot.

## Astra chef d'orchestre d'autres IA

Dans ces trois démos, Astra ne travaille pas seul : il s'appuie sur des moteurs 3D ou sur d'autres IA de génération d'images et de vidéo. Sa part exacte est difficile à mesurer.

{{< video src="21-xikhar.mp4" poster="21-xikhar.webp" >}}

[Shikhar](https://x.com/xikhar/status/2131710174582960467) montre une ville futuriste en vue à la troisième personne, avec des voitures et des passants. Annoncé : 12 heures de travail, avec Unreal, fal et Blender. C'est la deuxième vidéo la plus vue de ma liste, avec 13,2 millions de vues, juste derrière l'annonce d'OpenAI.

{{< video src="27-h4nkdog.mp4" poster="27-h4nkdog.webp" >}}

[Hank](https://x.com/h4nkdog/status/2131838661339529245) présente Astra comme un directeur artistique : les images de concept art (statues géantes, cités, vaisseaux) viennent de Midjourney 9, et Astra les a choisies et montées en passant par fal.

{{< video src="34-socialwithaayan.mp4" poster="34-socialwithaayan.webp" >}}

[Muhammad Ayan](https://x.com/socialwithaayan/status/2132460956869705833) montre Ronflex et Tortank qui se battent dans les rues de Paris, avec des explosions. Il parle d'« images volées d'un film hollywoodien à 200 millions de dollars ». La vidéo est générée par Seedance 2.5, un modèle vidéo, donc Astra n'a sans doute rendu aucune de ces images lui-même.

## Le monde physique

{{< video src="18-kellyv-ai.mp4" poster="18-kellyv-ai.webp" >}}

[KellyV](https://x.com/Kellyv_ai/status/2131740127005483303) montre le routage d'une carte électronique dense : multicouche, avec des composants BGA, 564 boîtiers, 9 627 segments de piste et 1 450 vias. Avec GPT-5.6, ce travail lui avait pris un mois ; avec Astra, presque une journée. La vidéo montre le routage, mais pas une carte fabriquée qui fonctionne.

{{< video src="29-josegarciaor.mp4" poster="29-josegarciaor.webp" >}}

[José Carlos](https://x.com/josegarciaor/status/2132056423597322548) avait plusieurs ESP32 chez lui. Il a demandé à Astra de détecter les mouvements uniquement grâce aux ondes Wi-Fi, sans caméra ni capteur. Filmé au téléphone : quand il bouge la main, la visualisation à l'écran réagit. C'est la démo la plus modeste visuellement et la plus concrète.

[Ton avis sur 18 et 29, en tant qu'élève de CIEL ?]

## Les comparaisons

Plusieurs personnes ont mis Astra face à ses concurrents ou à ses anciennes versions.

{{< video src="25-0chob.mp4" poster="25-0chob.webp" >}}

[Ochob](https://x.com/0chob/status/2131729096291889653) a donné la même consigne à Astra et à Claude Fable 5.2 : un rallye de nuit sur une route de montagne gelée, puis sur un lac gelé, en Three.js, 16 secondes. Il reconnaît que Fable s'en sort bien, mais préfère les rochers, la neige soulevée par les pneus et le brouillard d'Astra.

{{< video src="24-ennoiavectra-2.mp4" poster="24-ennoiavectra-2.webp" >}}

{{< video src="24-ennoiavectra-1.mp4" poster="24-ennoiavectra-1.webp" >}}

Le « test de l'hexagone », ce sont des balles qui rebondissent dans des hexagones qui tournent. C'est un test classique pour les modèles. [Ennoia Vectra](https://x.com/EnnoiaVectra/status/2131751599089537352) a demandé à Astra de mettre à jour une ancienne version faite pour la sortie de GPT-5.1. La version simple devient un voyage avec des sphères, un trou noir et des planètes.

{{< video src="22-vinceflibustier.mp4" poster="22-vinceflibustier.webp" >}}

[Vincent Flibustier](https://x.com/vinceflibustier/status/2131845088149995909) partage la même idée de jeu de sous-marin réalisée à sept mois d'écart : en mai 2026 avec GPT-5.5, en décembre avec Astra. L'écart est énorme. Attention, les vidéos sont créditées « @theo on X » : il les relaie, il ne les a pas faites.

Ces comparaisons sont parlantes, mais aucune ne suit un vrai protocole. Chacun publie le duel qu'il a fait, et on peut se douter qu'on voit surtout ceux où son modèle préféré gagne. La plus rigoureuse reste celle de Le PLOUTOS, plus haut, parce qu'elle donne le temps et le coût.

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

Les écarts sont énormes : de 9 minutes à 24 heures. Ce qui compte surtout, c'est ce que chacun inclut dans son chiffre. Les 30 $ de WALL·E ne comptent que le rendu. Les 12 heures de la ville futuriste comptent le travail de quelqu'un qui maîtrise déjà Unreal.

## Ce que je retiens

**« One-shot », vraiment ?** Beaucoup de tweets annoncent un résultat obtenu du premier coup. D'autres, plus honnêtes, parlent de 12 heures de travail ou répondent « Haha » à la question. Entre les deux, il y a des humains qui choisissent, corrigent et montent.

**Qui a fait quoi ?** Il y a une vraie différence entre la démo de 16 Kio écrite octet par octet et la bagarre de Pokémon générée par Seedance. Dans un cas, Astra fait tout. Dans l'autre, il coordonne d'autres outils. Les deux sont présentés comme « fait avec Astra ».

**Ce qu'on peut vérifier.** Les 1 000 shaders sont en open source, et trois jeux sont annoncés comme jouables en ligne. Tout le reste, on ne peut que le croire sur parole.

**Les droits.** WALL·E, Naruto, Pokémon, le style Kurzgesagt, le visage de vraies personnes : beaucoup de démos reprennent des œuvres et des gens qui n'ont rien demandé.

**Ce qui fait des vues.** Chiffres relevés le 15 décembre 2026. La démo la plus pointue techniquement, celle en code machine, fait 345 000 vues. Le faux timelapse de dessin en fait 7,9 millions, et la ville d'Unreal 13,2 millions. Ce qui impressionne le public, ce n'est pas forcément ce qui est difficile.

[Ton avis général ici.]

## Pour finir

{{< video src="01-miles-mazy.mp4" poster="01-miles-mazy.webp" >}}

[Miles Ma](https://x.com/miles_mazy/status/2131590614877970798) ressort une animation qui « marche à chaque sortie de modèle » : une tribu d'hommes des cavernes se prosterne devant GPT, court adorer Gemini, puis Claude, puis revient à GPT. Rien ne dit qu'elle a été faite par Astra, mais elle résume bien la course entre les entreprises d'IA. Le mois prochain, ce sera sans doute au tour d'un autre.
