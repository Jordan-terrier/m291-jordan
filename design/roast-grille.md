M291 · Fiche d'atelier · Grille de roast — e2-1

# Grille de roast

**Nom :** Jordan

Barème : 1 = cassé · 3 = moyen · 5 = ça va (ces pages n'auront jamais 5 partout).

| Capture | Lisibilité | Navigation | Feedback | Cohérence | Accessibilité | Phrase précise |
|---|---|---|---|---|---|---|
| 01 mur de texte | 1 | 2 | 3 | 2 | 1 | Le titre `h1`, les sous-titres et les paragraphes sont tous en 11px, normal et en ligne : on ne voit pas où commence l'article, et le gris `#888` sur blanc ne passe pas le contraste 4,5:1. |
| 02 labyrinthe | 3 | 1 | 2 | 2 | 2 | Le chemin « Menu > Espace > Plus > Options > Avancé > Liste » demande 5 niveaux pour une seule tâche, et le lien « Aide? » est collé en haut à droite, loin de tout le reste. |
| 03 silence | 3 | 3 | 1 | 3 | 1 | Le bouton « ok » a un texte `#ddd` sur un fond `#ddd` (contraste 1:1) et le clic ne fait rien : on ne sait ni qu'il est cliquable, ni si le compte a été créé. |
| 04 carnaval | 2 | 3 | 2 | 1 | 1 | Quatre polices (Comic Sans, Impact, Georgia, Courier) et du vert `#0f0` sur jaune `#ff0` : rien ne relie les éléments entre eux, et le prix promo n'est signalé que par la couleur rouge. |

## La pire, pour la présentation

Capture n° **03 (silence)** parce que c'est la seule où la personne **ne peut pas finir sa tâche** : le bouton est invisible (texte gris sur gris), il ne réagit pas au clic, et le petit texte « en cliquant vous acceptez tout » en `#ccc` 11px cache une condition importante. Les autres pages sont pénibles ; celle-ci laisse la personne bloquée sans savoir pourquoi.

## Pour les rapides — une correction mesurable par capture

| Capture | Correction mesurable |
|---|---|
| 01 mur de texte | Le `h1` passe à 28px en gras, les `h2` à 20px, le texte à 16px en `#333` (contraste ≥ 12:1) avec un interligne de 1,5 et une marge de 1rem entre les paragraphes. |
| 02 labyrinthe | Un menu de 3 liens maximum en haut de page ; « Liste » devient un lien direct visible dès l'arrivée, sans passer par 5 niveaux. |
| 03 silence | Le bouton devient « Créer mon compte », texte blanc sur fond `#1d4ed8` (contraste 6,7:1), et affiche « Compte créé ✓ » pendant 2 secondes après le clic. |
| 04 carnaval | Deux polices maximum, texte `#1a1a1a` sur fond `#fffdf5`, et le prix promo écrit « Promo −30 % » en plus de la couleur. |
