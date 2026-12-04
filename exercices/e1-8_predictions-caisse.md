# Prédictions — la caisse du kiosque (e1-8)

Fichier : [`e1-8_caisse.html`](e1-8_caisse.html)

> Les lignes « Ma prédiction » sont à remplir **par moi**, avant de cliquer (la fiche interdit de demander la réponse à l'IA avant).
> Les lignes « Résultat » et « Pourquoi » expliquent ce qui s'affiche vraiment.

## Scénario 1 — Frites

Ma prédiction : …

Résultat : `06 CHF`

Pourquoi : `total` vaut `0` (un nombre), mais on lui ajoute `"6"` **entre guillemets** (un texte). Nombre + texte = on colle les deux textes : `0 + "6"` → `"06"`.

## Scénario 2 — Frites, puis Boisson

Ma prédiction : …

Résultat : `064 CHF`

Pourquoi : la boîte contient déjà le texte `"06"`, on colle `"4"` derrière → `"064"`. Ce n'est pas une addition, c'est une concaténation.

## Scénario 3 — Frites, puis code PALEO, puis Appliquer

Ma prédiction : …

Résultat : non, le total reste à `06 CHF`.

Pourquoi : le script compare avec `"paleo"` en minuscules (`code === "paleo"`), alors que l'affiche dit `PALEO` en majuscules. `===` est strict : `"PALEO"` n'est pas égal à `"paleo"`.

## Scénario 4 — Frites, Vider le plateau, Frites

Ma prédiction : …

Résultat : `066 CHF`

Pourquoi : « Vider » efface l'écran (la vitrine affiche `0 CHF`) mais **pas** la boîte `total`, qui vaut toujours `"06"`. Au clic suivant, on colle `"6"` → `"066"`.

## Pour les rapides — les 3 pièges réparés

Dans `e1-8_caisse.html` (script du bas) :

1. **Nombres** : `total = total + 6;` et `total = total + 4;` (sans guillemets) → 6 puis 10.
2. **Code promo** : `code.trim().toUpperCase() === "PALEO"` → marche en majuscules comme en minuscules.
3. **Vider vraiment** : `total = 0;` puis `montrer();` → la boîte **et** l'écran repassent à 0.

Vérification des 4 scénarios après réparation : `6 CHF` · `10 CHF` · `0 CHF` · `6 CHF`.

> Le cadre gris « Le script » montre encore la version d'origine, pour pouvoir refaire l'exercice.
