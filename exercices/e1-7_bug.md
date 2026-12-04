# Bug du compteur — e1-7

Fichier : [`e1-7_compteur.html`](e1-7_compteur.html)

**Ce que je vois :** je clique sur +1 plusieurs fois, le chiffre à l'écran reste à 0. Dans la console (F12), on lit pourtant « n vaut maintenant 1 », « 2 », « 3 »…

**Ce que j'attendais :** que le chiffre à l'écran monte de 1 à chaque clic.

**La boîte qui change :** la variable `n` (en mémoire) augmente bien à chaque clic.

**Ce qui ne se met pas à jour :** le paragraphe `<p id="affiche">` (la « vitrine »). Personne ne recopie `n` vers l'écran.

## La correction

Une ligne ajoutée dans la fonction du clic, juste après `n = n + 1;` :

```js
affiche.textContent = n;
```

(avec `const affiche = document.getElementById("affiche");` en haut du script, pour attraper le paragraphe une seule fois).

## Expliqué à un camarade

La mémoire et l'écran sont deux mondes séparés. L'IA augmentait bien la boîte `n`, mais elle oubliait de recopier sa valeur dans le paragraphe affiché. Rien n'est automatique : sans `textContent = n`, la vitrine garde l'ancien chiffre, comme une ardoise qui affiche encore le prix d'hier.

## Pour les rapides

Un bouton **Reset** remet `n = 0` **et** recopie `0` à l'écran. Si on ne faisait que `n = 0`, l'écran resterait sur l'ancien chiffre : c'est exactement le même bug.
