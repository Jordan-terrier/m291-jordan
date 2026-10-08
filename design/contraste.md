M291 · Fiche d'atelier · Contrastes — s08

# Contrastes mesurés — maquette retenue : Sobre

Méthode : même formule que le [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) — luminance relative WCAG 2.x, ratio de 1:1 (aucun contraste) à 21:1 (noir sur blanc). Seuils utilisés :

- **Texte normal** : AA ≥ 4,5:1 · AAA ≥ 7:1
- **Texte large** (≥ 24px, ou ≥ 19px en gras) : AA ≥ 3:1 · AAA ≥ 4,5:1
- **Composants d'interface / objets graphiques** (bordures de champs, icônes porteuses de sens, séparateurs nécessaires à la compréhension) : ≥ 3:1 (WCAG 1.4.11)

Toutes les couleurs ci-dessous sont celles réellement utilisées dans la maquette Sobre (fond `#FAFAF8`, texte `#1B1B1A` / `#6E6E68`, accent ardoise `#3B4A57`, filets `#DEDEDA`, bloc photo `#EDEDE9`).

## Tableau des paires mesurées

| Élément | Premier plan | Fond | Ratio | Texte normal | Texte large |
|---|---|---|---|---|---|
| Texte principal / fond de page | `#1B1B1A` | `#FAFAF8` | **16,49:1** | ✅ AA/AAA | ✅ AA/AAA |
| Nom de destination (serif 19px) / fond | `#1B1B1A` | `#FAFAF8` | **16,49:1** | ✅ AA/AAA | ✅ AA/AAA |
| Prix (accent ardoise) / fond | `#3B4A57` | `#FAFAF8` | **8,72:1** | ✅ AA/AAA | ✅ AA/AAA |
| Texte atténué (type, saison, distance) / fond | `#6E6E68` | `#FAFAF8` | 4,91:1 | ✅ AA · ❌ AAA | ✅ AA/AAA |
| Filtres actifs en texte gris / fond | `#6E6E68` | `#FAFAF8` | 4,91:1 | ✅ AA · ❌ AAA | ✅ AA/AAA |
| Trait du champ de recherche / fond | `#1B1B1A` | `#FAFAF8` | **16,49:1** | — | — |
| Label « photo » / bloc image | `#8A8A83` | `#EDEDE9` | 2,96:1 | ❌ AA | ❌ AA |
| Filet de séparation des lignes / fond | `#DEDEDA` | `#FAFAF8` | 1,29:1 | — | ❌ UI (3:1) |
| Bloc image / fond de page | `#EDEDE9` | `#FAFAF8` | 1,12:1 | — | ❌ UI (3:1) |

## Synthèse par gravité

**Bloquant — empêche de faire la tâche**

- Le champ de recherche n'est signalé que par son trait inférieur : le trait lui-même est très contrasté (16,49:1), mais aucune bordure ne délimite la zone cliquable, donc on peut ne pas comprendre qu'on peut y taper. C'est la première étape du flow, donc l'impact est maximal.

**À corriger — visible mais sous le seuil**

- Texte atténué et filtres actifs à 4,91:1 : passe AA de justesse, échoue AAA. Il porte le type de voyage, la saison et la distance, c'est-à-dire des informations utiles à la décision, sur un téléphone utilisé dehors.
- Label « photo » du bloc image à 2,96:1 : sous tous les seuils. Dans la maquette ce n'est qu'un repère de wireframe, mais s'il devient un texte alternatif visible, il faut le foncer.

**Mineur — purement décoratif, sans impact sur la compréhension**

- Filet de séparation des lignes (1,29:1) et bloc image (1,12:1) : aucune information ne dépend de leur visibilité exacte, la liste reste compréhensible par l'espacement seul.

## Pistes de correction, vérifiées sur la même échelle

| Élément | Option | Nouveau ratio |
|---|---|---|
| Champ de recherche | Ajouter une bordure complète `#8A8A83` au lieu du seul trait inférieur | **3,32:1 ✅** (seuil UI 3:1) |
| Texte atténué (meta, filtres actifs) | Foncer `#6E6E68` en `#5C5C56` | **6,44:1 ✅** |
| Texte atténué, option AAA | Foncer `#6E6E68` en `#55554F` | **7,18:1 ✅** AAA |
| Texte des boutons sur fond accent | Crème `#FFFFFF` sur `#3B4A57` (déjà dans la palette) | **9,12:1 ✅** |
| Couleur de succès (favori ajouté) | `#2F6B4F` sur fond de page | **6,02:1 ✅** |
| Couleur d'erreur (aucun résultat) | `#9A3324` sur fond de page | **6,99:1 ✅** |

Aucune de ces corrections ne change la direction : elles foncent des gris déjà présents ou réutilisent l'accent ardoise de la maquette, donc le ton « sobre » reste intact.
