M291 · Fiche d'atelier · Critique et choix — e2-6

# Critique et choix des 3 designs

App : **Où partir ?** · écran critiqué : LISTE mobile (360 px) · persona : Laura, 19 ans

---

## Fiche critique — design 1 · *Audacieux*

| Force | Faiblesse |
|---|---|
| Critère : hiérarchie / lisibilité — preuve : le prix est en Syne 800 à 20px et le nom de la destination en 17px, contre 12px pour les métadonnées, sur un fond noir mesuré à *17,86:1* → Laura lit le budget avant même le nom de la ville, ce qui correspond à sa façon de chercher. | Critère : fidélité au brief — preuve : la barre de navigation et le bouton Filtres sont des aplats `#D6F24B` (vert acide saturé), alors que le brief interdit explicitement « les couleurs fluo ou saturées agressives en aplat de fond » → la direction contredit une règle écrite du brief. |
| Critère : feedback deviné — preuve : tout ce qui est cliquable est soit un aplat vert, soit cerclé de vert `#D6F24B` (champ de recherche, bouton Filtres, barre du bas) → même sur une image fixe, on sait où taper sans zoomer. | Critère : densité / navigation — preuve : le titre en capitales occupe 46px de haut sur deux lignes, soit environ un quart de l'écran, et seules 3 destinations restent visibles sans défiler → pour quelqu'un qui scrolle vite, c'est du contenu perdu à chaque écran. |

*Verdict*

J'élimine ce design parce qu'il va contre un interdit du brief et qu'il sacrifie de la place à l'effet graphique, alors que ma tâche principale demande de voir plusieurs destinations à la fois.

---

## Fiche critique — design 2 · *Chaleureux*

| Force | Faiblesse |
|---|---|
| Critère : cohérence — preuve : la même palette ivoire/terracotta et le même couple Fraunces + Karla reviennent sur l'en-tête, les cartes, les puces et la barre du bas → une seule identité visuelle, aucune rupture d'un bloc à l'autre. | Critère : hiérarchie / fidélité au brief — preuve : la photo fait 112px de haut et le prix 14px sur la même carte, alors que le brief demande des « photos présentes mais jamais au détriment des informations chiffrées » → le rapport est inversé, l'image prend le pas sur le budget. |
| Critère : attractivité / ton — preuve : fond papier `#FBF6EE`, serif et photo pleine largeur en haut de carte → c'est la seule des trois directions qui donne envie de partir, ce qui est l'émotion visée par le pitch. | Critère : navigation / densité — preuve : les cartes empilées avec photo mesurent environ 230px chacune → seules 2 destinations tiennent à l'écran, donc comparer trois budgets demande plusieurs allers-retours de défilement. |

*Verdict*

J'élimine ce design parce que, malgré son attractivité, il montre le moins de destinations à la fois et met la photo au-dessus du budget, ce qui est l'inverse de ce que Laura regarde en premier.

---

## Fiche critique — design 3 · direction *Sobre*

| Force | Faiblesse |
|---|---|
| Critère : navigation / densité — preuve : la liste utilise des lignes séparées par un filet `1px solid #DEDEDA` au lieu de cartes, et les prix sont alignés à droite dans une seule colonne → 4 destinations visibles sans défiler et les budgets se comparent dans la liste, avant même la page de comparaison. | Critère : feedback deviné (le plus grave des 3) — preuve : le champ de recherche est réduit à un trait sous le texte, sans bordure ni fond, et le mot « photo » dans le bloc image mesure *2,96:1* → rien ne dit qu'on peut taper dans ce champ, alors que c'est le premier geste du flow. |
| Critère : fidélité au brief — preuve : fond `#FAFAF8` non blanc pur, texte `#1B1B1A` jamais noir pur, une seule couleur d'accent `#3B4A57`, aucune texture → les quatre lignes de la section Palette du brief sont respectées telles quelles. | Critère : accessibilité (contraste) — preuve : le texte atténué (type, saison, distance, filtres actifs) est à *4,91:1*, juste au-dessus du seuil AA de 4,5:1 mais sous AAA → lisible en intérieur, limite pour Laura dans le bus en plein soleil. |

*Verdict*

Je garde ce design, parce que c'est celui qui sert le mieux la tâche principale et qu'il respecte le brief ; ses deux faiblesses se corrigent sans toucher à la palette.

---

## Tableau comparatif — les 3 designs

Barème : 1 = cassé · 3 = moyen · 5 = ça va (ces maquettes n'auront jamais 5 partout).

| Design | Lisibilité | Navigation | Feedback | Cohérence | Accessibilité | Fidélité au brief | Phrase précise |
|---|---|---|---|---|---|---|---|
| Audacieux | 5 | 3 | 5 | 5 | 5 | 1 | L'aplat vert acide va contre un interdit du brief et le titre géant ne laisse que 3 résultats visibles |
| Chaleureux | 4 | 3 | 4 | 5 | 4 | 3 | La photo fait 112px et le prix 14px : l'image passe devant l'information chiffrée demandée par le brief |
| Sobre | 5 | 5 | 1 | 5 | 3 | 5 | Le champ de recherche réduit à un trait ne se devine pas comme cliquable, alors que c'est la première étape du flow |

---

## Choix

Je retiens Sobre parce que Laura, dans le bus avec une main prise, voit quatre destinations et leurs prix alignés dans la même colonne sans faire défiler, et peut donc comparer les budgets qui sont sa première question.

J'abandonne Audacieux parce que son aplat vert acide contredit l'interdit « pas de couleurs saturées agressives » du brief, et Chaleureux parce que ses grandes photos ne laissent que deux destinations visibles et reléguent le budget au second plan.

---

## Ce que je corrige sur le design retenu

- [ ] Rendre le champ de recherche visible comme un champ : bordure `#8A8A83` mesurée à *3,32:1*, au-dessus du seuil de 3:1 pour les composants d'interface.
- [ ] Foncer le texte atténué de `#6E6E68` (4,91:1) à `#5C5C56` (*6,44:1*).
- [ ] Reprendre du design Audacieux les puces de filtres actifs cliquables, pour retirer un filtre d'un geste.
- [ ] Agrandir un peu les blocs photo, en gardant le prix au moins aussi visible.
