---
title: Stage à l'UEM
date: 2025-03-01
tags:
  - cv
  - stage
  - hardware
resume: Script PowerShell, effacement de données au service informatique de l'UEM.
draft: false
epingle: false
---

J'ai fait mon stage de seconde au service IT de l'[Usine d'Électricité de Metz](https://fr.wikipedia.org/wiki/Usine_d%27%C3%A9lectricit%C3%A9_de_Metz), une sorte d'entreprise publique ([SEML](https://fr.wikipedia.org/wiki/Soci%C3%A9t%C3%A9_d%27%C3%A9conomie_mixte)) de la Ville  de Metz qui la détient à 85% au moment ou j'écris ces mots.

## .ps1

On m'a d'abord confié un script PowerShell : extraire des informations de fichiers Excel et les afficher sous forme de rapport avec un echo.
PowerShell était imposé ; j'aurais vraiment préféré Bash, que je commençais à mieux connaître, surtout pour sa documentation, bien meilleure. Et surtout, je ne connaissais pas du tout Powershell.

J'ai eu très peu d'aide, je me suis surtout débrouillé avec Internet et l'IA (ChatGPT gratuit, à l'époque, et Microsoft Copilot), qui me suggérait surtout des commandes PowerShell inadaptées et m'a fait perdre beaucoup de temps.

J'ai quand même réussi à produire un script fonctionnel que je comprenais entièrement.
Malheureusement, je n'ai pas eu l'autorisation de partager mon travail.

## Massacre d'octets

Ensuite, du matériel : une centaine de vieux disques durs à effacer avec KillDisk, avec une des méthodes les plus lourdes qu'il proposait à l'époque, sur un poste Ubuntu. Ça a été en fait ma tâche de fond pendant ce stage, et je n'ai fait que la moitié des disque, car la méthode en question était très chronophage et je n'avait le matériel pour effacer que deux HDD en même temps.

J'ai aussi réinitialisé un NAS QNAP depuis son interface web, et six vieux pare-feux Fortinet avec le bouton reset.
