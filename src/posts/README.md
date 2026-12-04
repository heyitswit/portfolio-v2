# Écrire un article ou une note

Chaque publication a son propre dossier dans `src/posts/`. Le nom du dossier devient l'adresse de la page : `src/posts/mon-sujet/` est publié sur `/fr/blog/mon-sujet`.

```
src/posts/
  mon-sujet/
    fr.md            version française (obligatoire)
    en.md            version anglaise (articles seulement, facultatif)
    MaDemo.svelte    composants utilisés uniquement par cette publication
```

Un composant utilisé par plusieurs publications va dans `src/lib/components/content/`.

Pour partir d'un modèle, copie `src/posts/modele-note/`.

## L'en-tête

L'en-tête se place tout en haut du fichier, entre deux lignes `---`.

```yaml
---
title: 'Titre affiché en haut de la page'
description: 'Une ou deux phrases, reprises dans la liste et sur Google.'
date: '2026-12-04'
published: true
tags: ['Svelte', 'TypeScript']
---
```

Avec `published: false`, la page n'existe pas sur le site. Ça sert pour les brouillons.

Dans le titre, du texte entre accents graves (`` `__NUXT_DATA__` ``) s'affiche en police de code et en vert.

### Champs facultatifs

| Champ | Effet |
| --- | --- |
| `kind: note` | Range la publication dans les notes. Sans ce champ, c'est un article. |
| `cover: '$effect'` | Notes : mot affiché en grand sur la carte dans la liste. Sans ce champ, le premier tag est utilisé. |
| `image: '/blog-images/...'` | Articles : image de la carte dans la liste. Le fichier va dans `static/blog-images/`. |
| `summary:` | Liste de deux ou trois phrases affichées dans le bloc « En bref ». |
| `writtenWith: 'Nuxt 3.13'` | Affiche « Écrit avec Nuxt 3.13 » sous le titre. |
| `mission: 'meaty-sa'` | Ajoute un lien vers cette mission de la page d'accueil, en fin d'article. Les identifiants sont dans `src/lib/stores/portfolio.ts`. |
| `demo: true` | Affiche le badge « Démo interactive » sur la carte. |
| `glossary:` | Termes expliqués au survol (voir plus bas). |

Exemple avec les listes :

```yaml
summary:
  - "Première idée à retenir."
  - "Deuxième idée."
glossary:
  SSR: "Rendu côté serveur : la page arrive déjà remplie."
  payload: "Les données envoyées avec la page."
```

## Le texte

Le texte s'écrit en markdown classique : `##` pour les sections, `**gras**`, `*italique*`, `[lien](https://...)`, listes, images.

Ne mets pas de titre `#` en début de fichier, la page affiche déjà le titre de l'en-tête.

Les titres `##` forment le sommaire sur le côté. Le sommaire apparaît à partir de deux titres.

### Glossaire

Chaque terme listé dans `glossary` est souligné en pointillés à sa première apparition dans le texte. Sa définition s'affiche au survol. Le terme n'est pas marqué s'il apparaît dans un titre, un lien ou du code.

### Encadrés

Une citation qui commence par `[!NOTE]`, `[!TIP]` ou `[!WARNING]` devient un encadré « Note », « Astuce » ou « Attention ».

```md
> [!WARNING]
> Sans cache, le parser boucle à l'infini.
```

### Blocs de code

Après le langage, `title="..."` affiche un nom de fichier, et des numéros entre accolades surlignent des lignes.

````md
```ts title="resolve.ts" {2,5-7}
function resolve(idx: number) {
  ...
}
```
````

Chaque bloc a un bouton « Copier ».

### Composants interactifs

Pour insérer un composant Svelte, importe-le juste après l'en-tête, puis place-le dans le texte :

```md
---
title: '...'
---

<script>
	import MaDemo from './MaDemo.svelte';
</script>

Un paragraphe.

<MaDemo lang="fr" />
```

Un composant de démo ne fait pas d'appel réseau : il reste ainsi fiable dans le temps.

## Notes et langues

Les notes sont en français seulement : un fichier `fr.md` suffit. Les articles peuvent avoir un `en.md`. Dans ce cas, un sélecteur FR/EN apparaît en haut de l'article.

## Vérifier avant de publier

```bash
bun run dev
```

Puis ouvre `http://localhost:5173/fr/blog`.
