---
title: Jason Translator
date: 2026-08-01
tags:
  - cv
  - perso
  - ia
resume: Un traducteur hors ligne pour Windows et Linux et un échec.
draft: false
epingle: false
---

Un traducteur qui tourne en local, sans compte ni serveur. On télécharge les langues au premier lancement, ensuite plus besoin d'Internet.

C'est aussi mon premier logiciel vibecodé.

[Le site](https://jason-translator.github.io/jason/), [le code](https://github.com/Jason-Translator/jason) (MIT).

## Ce que j'ai fait

L'idée, les choix techniques, l'interface et les tests. Le reste c'est Claude Code.

Sous le capot :

- Argos Translate et CTranslate2 pour traduire
- Lingua pour détecter la langue
- PySide6 (Qt) pour l'interface, en Python
- PyInstaller, puis AppImage sous Linux et Inno Setup sous Windows

## Pourquoi c'est un échec

La traduction est moins forcément bonne que DeepL ou Google, et tout passe par l'anglais. Sur la capture du site, il écrit "Je traduit". Mais c'est normal pour un traducteur local, qui doit composer avec les limites de la machine...

Le problème :

- Personne ne l'utilise, aucun retour.
- Pas retenu au concours Innovez de Science et Vie Junior.

Difficile de maintenir un truc qui ne rapporte rien, ni socialement ni financièrement, et qui ne vous plaît pas, même avec l'IA.

Je devrais l'archiver. Peut-être que je le referai un jour, sous la forme d'une sorte de LMStudio dédié aux LLM de traduction ?

## Captures d'écran

![](jason-sombre.webp)![](jason-windows.webp)![](Screenshot%202026-12-16%20at%2018-44-10%20Jason%20%E2%80%94%20traducteur%20hors%20ligne.webp)
