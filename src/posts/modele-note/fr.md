---
title: 'Titre de la note'
description: 'Une phrase qui dit ce que la note apprend au lecteur.'
date: '2026-12-04'
published: false
kind: note
cover: '$effect'
tags: ['Svelte']
---

Une note fait entre 200 et 400 mots. Le mot-clé de `cover` s'affiche en grand sur sa carte dans la liste du blog.

> [!TIP]
> Les encadrés s'écrivent avec `[!NOTE]`, `[!TIP]` ou `[!WARNING]` en début de citation.

```ts title="exemple.ts" {2}
const count = $state(0);
const double = $derived(count * 2);
```
