# Journal du jeu du prompt — e1-5 et e1-5b

Fichier : [`e1-5_index.html`](e1-5_index.html)

## Manche 1 — trop vague

Prompt : `change le bouton`

Ce que l'IA a fait : *(à compléter par moi : envoyer ce prompt dans un chat et noter ce qu'il invente)*

Pourquoi c'est un problème : « change le bouton » ne dit ni **quel** bouton (il n'y a pas d'id), ni **quoi** changer (couleur ? texte ? taille ?), ni **quand** (au clic ? tout de suite ?). L'IA doit deviner, alors elle invente souvent une nouvelle page, un framework ou plusieurs fichiers que je n'ai pas demandés.

## Manche 2 — précis

Outil : Claude (Claude Code dans VS Code)

Prompt :

```text
Je suis élève M291, je débute. Pas de framework, pas de Bootstrap, pas de librairie.
Voici mon fichier index.html (ci-dessus).
Tâche unique :
- le bouton dont l'id est "magic"
- au clic, son fond devient #e36414 et le texte devient blanc
- tu n'ajoutes qu'un petit script, dans le même fichier
- tu ne changes ni le titre, ni le paragraphe, ni la mise en page
Ensuite, AVANT le code, explique en 4 phrases :
1. quelle ligne « écoute » le clic
2. quelle ligne change la couleur
3. pourquoi on a besoin de l'id "magic"
4. ce que tu n'as volontairement pas touché
```

Résultat : le bouton devient orange (`#e36414`) avec le texte blanc au clic. ✅

Explication que je retiens :

1. `magic.addEventListener("click", function () { … })` est la ligne qui **écoute** le clic : la fonction ne s'exécute que quand on clique.
2. `magic.style.background = "#e36414";` change le fond, `magic.style.color = "#ffffff";` met le texte en blanc.
3. L'id `"magic"` permet à `document.getElementById("magic")` de trouver **ce** bouton précis dans la page, sans confusion avec un autre élément.
4. Le titre, le paragraphe et le CSS de la page n'ont pas été touchés : on a seulement ajouté un `<script>` à la fin du `<body>`.

## Pour les rapides

Ajout d'un message « Clique ! » sous le bouton après le premier clic (`<p id="message-clic" hidden>` qu'on rend visible avec `messageClic.hidden = false`).

## Ce que je changerais la prochaine fois

Donner tout de suite l'id de l'élément, la couleur exacte et l'événement (clic), et demander l'explication **avant** le code. Un prompt = une seule tâche.

---

## Manche 3 — autre outil (e1-5b)

Outil A (e1-5) : Claude
Outil B (aujourd'hui) : *(à compléter : ChatGPT, Gemini, Grok ou Copilot)*

| Critère | Outil A (Claude) | Outil B |
| --- | --- | --- |
| A-t-il expliqué avant le code ? | Oui | |
| A-t-il touché uniquement #magic ? | Oui | |
| A-t-il ajouté Bootstrap / une librairie ? | Non | |
| Le clic marche après collage ? | Oui | |
| J'ai compris sa version ? | Oui | |

Ce que je **garde** (et pourquoi) : la version A, parce qu'elle tient en 4 lignes de script et que je peux expliquer chaque ligne.

Une hallucination repérée (si oui) : *(à compléter après le test avec l'outil B)*
