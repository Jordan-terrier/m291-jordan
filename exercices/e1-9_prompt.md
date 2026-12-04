# Prompt — setlist coincée (e1-9)

Fichier réparé : [`e1-9_setlist.html`](e1-9_setlist.html)

**Le bug en une phrase :** je glisse « Echo du Jura » au-dessus de « Fanfare de Nyon », le curseur affiche un panneau « interdit » et, quand je lâche, la ligne revient à sa place ; j'attendais qu'elle se pose au nouvel endroit.

```text
Voici mon HTML/JS (je colle le fichier).
Ce que je veux : pouvoir glisser une ligne de la liste pour changer l'ordre
(horaires du plus tôt au plus tard). Pas de librairie. Pas de nouvelle page.
Ce que je vois quand je glisse : le curseur montre un sens interdit au-dessus
des autres lignes, et quand je lâche, la ligne revient à sa place.
Ce que dit la console (F12) : « prise : morceau-echo » au moment où je prends
la ligne, puis plus rien (jamais de message « dépôt »).
Explique d'abord le concept du glisser-déposer HTML :
quels événements, dans quel ordre, et pourquoi dragover a souvent besoin
de preventDefault.
Liste ensuite les problèmes de CE fichier (pas d'un exemple inventé).
Propose ENSUITE le plus petit changement possible.
Ne réécris pas toute la page.
```

## Les problèmes trouvés dans ce fichier

1. **Pas d'écouteur `dragover`** : par défaut, le navigateur refuse le dépôt. Sans `e.preventDefault()` dans `dragover`, l'événement `drop` ne part jamais (c'est pour ça que la console reste muette au dépôt).
2. **Sacoche mal étiquetée** : on range l'id avec `setData("text/id", …)` mais on le relit avec `getData("text/plain")`. Les deux étiquettes doivent être identiques, sinon on relit une sacoche vide.
3. **Mauvaise cible** : `e.target` peut être le `<span>` de l'heure ou du nom. On utilise `e.target.closest("li")` pour toujours viser la ligne entière.

Le décor (ids, CSS, noms des groupes) n'a pas été touché.

Vérification : les cinq lignes se réordonnent en 18:00 → 19:00 → 20:10 → 21:40 → 22:30.

## Ce que j'ai compris (3 phrases)

Le glisser-déposer n'est pas un seul clic mais une suite d'événements : `dragstart` (on prend), `dragover` (on survole) et `drop` (on pose). Le vrai problème était que le survol n'autorisait pas le dépôt : sans `preventDefault` dans `dragover`, la sonnette `drop` n'avait jamais le droit de sonner. En plus, l'étiquette de la sacoche n'était pas la même à l'aller (`text/id`) et au retour (`text/plain`), donc même un dépôt réussi aurait reçu un id vide.

## Pour les rapides

Le message « ✔ Horaires dans l'ordre » s'affiche seulement quand les `data-heure` montent de ligne en ligne ; s'il reste un groupe trop tôt en bas, il disparaît.
