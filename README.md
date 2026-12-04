# VISIT — Où partir ? · M291 Jordan

VISIT aide à choisir une destination de voyage en quelques secondes à partir de son **budget**, de sa **saison** et du **type de voyage**. Une seule tâche : filtrer, comparer, décider.

Persona : Laura, 19 ans, apprentie, sur téléphone dans le bus (voir [`design/persona.md`](design/persona.md)).

## En ligne

- **Application :** https://jordan-terrier.github.io/m291-jordan/
- **Page profil (e1-2b) :** https://jordan-terrier.github.io/m291-jordan/exercices/e1-2b_index.html

> GitHub Pages : *Settings → Pages → Deploy from a branch → `main` / `(root)` → Save*.

### Comment ouvrir l'app

Les cartes viennent de `data.json`, chargé avec `fetch`. **En double-clic sur `index.html`, le navigateur bloque `fetch`** (adresse `file://`) : la page affiche alors un message d'erreur qui explique quoi faire, et aucune carte. Il faut ouvrir l'app :
- **en ligne**, à l'adresse GitHub Pages ci-dessus ;
- **ou dans VS Code** avec l'extension *Live Server* : clic droit sur `index.html` → *Open with Live Server*.

---

## Ce que l'app fait

| Écran du brief | Où dans le code | Ce qu'on peut faire |
|---|---|---|
| Accueil et propositions | `.accueil`, `.idees`, `#coups-de-coeur` | Un bandeau d'accueil, **7 idées en un clic** (Plage cet été, Montagne en hiver, Petit budget, Week-end tout près, City-trip, Nature, Le grand voyage), une rangée de **12 coups de cœur** qu'on fait défiler, et un bouton **« Surprends-moi »** qui ouvre une destination au hasard parmi les résultats. |
| 1. Liste (recherche + filtres actifs) | `#vue-liste` | Taper un nom de ville ou de pays : la liste change à chaque lettre, et le champ **propose les noms** (`<datalist>`, 151 propositions). Les filtres actifs s'affichent en puces, on les retire d'un geste (×). Trier par budget, distance ou A–Z. |
| 2. Filtres | `#panneau-filtres` | Budget max (curseur), saison, durée, type de voyage, distance. Sur téléphone, le panneau s'ouvre avec le bouton « Filtres (n) » ; sur ordinateur, il est toujours visible à gauche. |
| 3. Détail d'une destination | `<dialog id="detail">` | Toucher une carte ouvre la fiche : budget, saison, durée, distance, type, description, « À voir sur place », boutons Ajouter aux favoris et Comparer. |
| 4. Favoris / comparaison | `#vue-favoris` | Le cœur garde une destination de côté (sauvée dans le navigateur). On coche 2 ou 3 favoris : un tableau les compare et écrit « ✔ le moins cher » / « ✔ la plus proche ». |
| 5. Aucun résultat | `#vide` | Un message dit **quel filtre bloque** et combien de destinations on verrait sans lui, avec un bouton pour le retirer et un bouton Réinitialiser. |
| Formulaire | `#formulaire` (page Favoris → « + Ajouter ») | Ajouter une destination conseillée par un·e ami·e. 4 règles de validation, erreurs dans `#erreurs`, jamais d'`alert`. |

> **Les destinations ajoutées avec le formulaire restent jusqu'au rechargement de la page** : elles vivent en mémoire, le navigateur n'écrit pas dans `data.json`. Les favoris, eux, sont gardés dans le navigateur (`localStorage`).

### Trajet des données (fiche d'architecture)

```
data.json ──fetch──▶ destinations (tableau en mémoire) ──filtrer + trier──▶ cartes <article class="carte"> ──▶ écran
                               ▲                                                     │
              formulaire (unshift en tête)                         cœur ──▶ favoris ──▶ localStorage
```

| Fichier | Rôle |
|---|---|
| `index.html` | Les 5 écrans (squelette du prof e3-1, complété). Charge `style.css` et `app.js` avec `defer`. |
| `style.css` | Design tokens dans `:root` (palette de [`design/palette.md`](design/palette.md)), mobile d'abord, `@media (min-width: 900px)` pour l'ordinateur. |
| `app.js` | Un seul fichier JS, sans module ni librairie. Sections numérotées : 1 boîtes · 3 fetch · 5 filtres · 6 affichage · 6 bis propositions · 7 favoris · 8 comparaison · 9 détail · 10 navigation · 11 événements · 12 formulaire. |
| `data.json` | **108 destinations** : 88 en Europe (dont 9 en Suisse), les autres dans le monde (Bali, Tokyo, New York, Costa Rica…). Étiquettes : id, nom, pays, type, saisons, budget, budgetMax, duree, dureeConseillee, distance, description, aVoir, populaire. |
| `icones/*.svg` | 13 icônes SVG faites à la main (loupe, filtre, cœur, fermer, retour, globe, et une par type de voyage). |

### Les 3 micro-interactions (+1)

1. **Hover des boutons et des cartes** (`transition` 0,2 s, la carte se soulève avec une ombre) — il dit : « je suis cliquable ». Sans lui, Laura ne voit pas que toute la carte ouvre la fiche.
2. **Fondu des cartes à l'arrivée** (`@keyframes fondu`) — il dit : « la liste vient d'arriver ». La liste n'apparaît pas en claquant, et une destination ajoutée par le formulaire se voit tout de suite.
3. **Feedback de clic sur le cœur et sur « Ajouter aux favoris »** (le cœur bat une fois, le bouton passe au vert « Dans mes favoris ✓ » pendant 1 s) — il dit : « c'est pris en compte ».
4. **Skeleton de chargement** (rectangles gris qui pulsent) — il dit : « ça charge encore, l'app n'est pas morte ».

Bonus : `@media (prefers-reduced-motion: reduce)` coupe toutes les animations pour les personnes que le mouvement dérange.

### Écarts avec la maquette Sobre (et pourquoi)

- **Couleurs et polices de la maquette Chaleureuse** (ivoire, terracotta, Fraunces + Karla) sur la structure Sobre : en vrai, l'ardoise et le gris rendaient l'app froide, alors que le pitch veut « donner envie de partir ». Tous les contrastes restent AA (voir [`design/palette.md`](design/palette.md)).
- **Lignes devenues des cartes blanches arrondies** avec une ombre légère : chaque destination se détache mieux du fond ivoire.
- **Bandeau d'accueil, idées en un clic et coups de cœur** : repris de la section « Destinations populaires » du wireframe ordinateur. Laura ne sait pas toujours où aller : on lui propose des pistes avant même qu'elle tape.

- **Champ de recherche avec une bordure complète** au lieu d'un simple trait : corrigé après la critique e2-6 et les contrastes s08 (`#8A8A83`, 3,32:1).
- **Texte atténué foncé** de `#6E6E68` à `#5C5C56` (4,91:1 → 6,44:1) pour être lisible dehors sur téléphone.
- **Puces de filtres actifs cliquables (×)** reprises de la maquette Audacieuse, comme prévu dans [`design/critique_et_choix.md`](design/critique_et_choix.md).
- **Pas de vraies photos** : à la place, un bloc en dégradé de couleur (turquoise pour la plage, bleu-gris pour la montagne, terracotta pour la ville, vert pour la nature) avec l'icône du type de voyage. Les photos libres de droits alourdiraient le projet et le brief dit « jamais au détriment des informations chiffrées ».
- **Cœur sur chaque ligne** de la liste : pas dans la maquette, ajouté pour garder une destination de côté sans ouvrir la fiche (tâche n°1 du flow plus courte).
- **Pas de « charger la suite » / pagination** : 40 destinations tiennent dans une liste qu'on filtre.

### Accessibilité vérifiée

Contrastes AA partout (tableau dans [`design/contraste.md`](design/contraste.md) et [`design/palette.md`](design/palette.md)), labels sur tous les champs, zones touchables d'au moins 44 px, navigation au clavier (lien d'évitement, `:focus-visible`, `<dialog>` qui se ferme avec Échap), erreurs écrites avec le mot « Erreur » et pas seulement en rouge, meilleure valeur du comparatif écrite en toutes lettres.

---

## État des lieux (cahier des charges note 3)

| Ligne du cahier | État | Comment on le voit |
|---|---|---|
| Pages s'ouvre en navigation privée | à vérifier en ligne | Activer Pages (voir plus haut), ouvrir l'adresse en navigation privée, F12 → Network : `data.json` en 200. |
| Cartes chargées depuis `data.json` par `fetch` | fait | Changer un nom dans `data.json`, push, recharger : la carte change. |
| HTML, CSS, JS seuls (pas de Bootstrap, React, Sass) | fait | Aucun framework ; seules les 2 polices Google Fonts sont chargées. |
| Conforme à la maquette, écarts expliqués | fait | Section « Écarts » ci-dessus. |
| `data.json` ≥ 30 fiches | fait | 108 fiches, JSON valide. |
| Recherche ou filtre | fait | Taper « xyz » → message ; taper « lisb » → Lisbonne. |
| Formulaire validé, erreurs dans `#erreurs`, pas d'alert | fait | Envoyer le formulaire vide → 4 phrases dans la page. |
| ≥ 3 micro-interactions | fait | Section « micro-interactions » ci-dessus. |
| Responsive | fait | Testé à 375 px (téléphone) et 1280 px (ordinateur). |
| Icônes SVG | fait | Dossier `icones/`. |
| Commits réguliers et parlants | fait | Un commit par exercice / étape. |
| README avec journal IA | fait | Section suivante. |
| Test croisé avec un·e camarade (s16) | à faire (s16) | Faire la tâche du persona sur l'app en ligne, corriger 2 choses. |
| Contrôles de fin : Lighthouse, clavier (s17) | à faire (s17) | Chrome → F12 → Lighthouse. |

---

## Journal IA

Le code de l'app et les corrections des exercices ont été produits avec **Claude (Claude Code dans VS Code)**, puis relus et testés dans le navigateur.

### 1. Intégrer l'écran liste sur le squelette du prof (semaine 9)
- **Outil et date :** Claude Code, décembre 2026
- **Ce que j'ai demandé :** greffer l'écran liste de la maquette Sobre sur `index.html` / `style.css` / `app.js` du dossier `e3-1-maquette-en-vrai/depart`, avec la palette de `design/palette.md` dans `:root`, mobile d'abord, 2 polices maximum, pas de framework.
- **Ce que l'IA a rendu de faux ou d'inutile :** le bouton « Filtres ( 0 ) » et « Favoris ( 0 ) » s'affichaient avec des espaces en trop et sur 3 lignes dans la barre du bas (le texte et le chiffre devenaient des éléments séparés dans le `flex`).
- **Ce que j'ai corrigé :** j'ai enveloppé le texte dans un `<span>` (`index.html`), vérifié sur téléphone (375 px) puis sur ordinateur.

### 2. Compléter `data.json` jusqu'à 40 fiches (semaine 10)
- **Outil et date :** Claude Code, décembre 2026
- **Ce que j'ai demandé :** des fiches avec exactement les étiquettes du brief (nom, pays, type, saisons, budget, durée, distance, description, à voir), pas de champ en plus, saisons et types en codes (`ete`, `montagne`).
- **Ce que l'IA a rendu de faux ou d'inutile :** à vérifier par moi sur 5 fiches au hasard (distances depuis Lausanne, prix crédibles) ; aucune virgule finale ni booléen entre guillemets.
- **Ce que j'ai corrigé :** validation du JSON (jsonlint) ; les distances et budgets de Zermatt, Innsbruck, Lisbonne, Ljubljana et Tromsø reprennent ceux des wireframes.

### 3. Recherche, filtres et message « aucun résultat » (semaine 12)
- **Outil et date :** Claude Code, décembre 2026
- **Ce que j'ai demandé :** filtrer à chaque lettre (`input`) sans relancer `fetch`, filtres du brief, et un message qui dit quel filtre bloque. Formulaire avec `preventDefault`, `FormData`, erreurs dans `#erreurs`, pas d'`alert`.
- **Ce que l'IA a rendu de faux ou d'inutile :** (a) en tapant « tromso », Tromsø n'était pas trouvée : `normalize("NFD")` enlève les accents mais pas le « ø » ; (b) si le mot tapé ne trouvait rien **et** qu'un filtre était actif, le message disait « plusieurs filtres bloquent » au lieu de parler de la recherche.
- **Ce que j'ai corrigé :** ajout de `.replace(/ø/g, "o")` dans `simplifier()` et réécriture de `expliquerVide()` pour parler de la recherche quand aucun filtre ne débloque la liste (`app.js`). Testé : « xyz » → message, « tromso » → Tromsø.

### 4. Rendre l'app plus utilisable et plus chaleureuse (sprint 2)
- **Outil et date :** Claude Code, décembre 2026
- **Ce que j'ai demandé :** « il n'y a rien qu'on peut sélectionner et il n'y a pas de proposition dans mon application. Ajoute des destinations pour qu'elle paraisse réaliste et utilisable, avec un peu plus de design pour qu'elle soit moins neutre et plus chaleureuse. »
- **Ce que l'IA a trouvé :** rien ne s'affichait parce que j'ouvrais `index.html` en **double-clic** : le navigateur bloque `fetch("data.json")` en `file://`, et l'ancien message d'erreur parlait seulement de « connexion ».
- **Ce que l'IA a rendu de faux ou d'inutile :** le cœur plein restait gris-bleu (ancienne couleur écrite dans `coeur-plein.svg`), la photo de la fiche détail restait beige (la règle `.detail-photo` écrasait le dégradé), et le « ? » du titre passait seul à la ligne sur téléphone.
- **Ce que j'ai corrigé :** couleur du SVG, suppression du `background` dans `.detail-photo`, espace insécable avant le « ? » (`&nbsp;`), message d'erreur spécial quand la page est ouverte en `file://`. Testé à 375 px et 1280 px : les 7 idées, la recherche « Lisbonne, Portugal » choisie dans les propositions, « Surprends-moi ».

---

## Ce que j'ai ajouté dans ce dépôt (pour l'enseignant)

### Exercices E1 — dossier [`exercices/`](exercices/)

| Fiche | Fichiers | Ce qui a été fait |
|---|---|---|
| e1-1 Mon repo | `e1-1_README.md` | Présentation (déjà fait). |
| e1-2b Page profil | `e1-2b_index.html` | Page profil (déjà faite). |
| e1-4 Kit IA | `e1-4_kit-ia.md` | Tableau des outils gratuits (déjà fait). |
| e1-5 / e1-5b Jeu du prompt | `e1-5_index.html`, `e1-5_journal-prompt.md` | Le bouton `#magic` devient orange au clic + message « Clique ! » ; journal des manches. La manche 1 et l'outil B (e1-5b) sont à compléter moi-même dans un autre chat. |
| e1-6 Prédis avant de cliquer | `e1-6_predictions.md`, `e1-6_six-extraits.html` | Déjà fait. |
| e1-7 L'IA a tort | `e1-7_compteur.html`, `e1-7_bug.md` | Le chiffre suit maintenant les clics (`affiche.textContent = n`) + bouton Reset. |
| e1-8 La caisse | `e1-8_caisse.html`, `e1-8_predictions-caisse.md` | Explication des 4 scénarios + réparation des 3 pièges (nombres, PALEO, vider). Mes prédictions sont à écrire dans le fichier. |
| e1-9 La setlist | `e1-9_setlist.html`, `e1-9_prompt.md` | Glisser-déposer réparé (`dragover` + `preventDefault`, même type `text/plain`, cible `closest("li")`) + message « Horaires dans l'ordre ». |
| e1-10 Évaluation formative | `e1-10_résutlat.md` | Déjà fait. |

### Dossier design E2 — dossier [`design/`](design/)

| Fiche | Fichier |
|---|---|
| e2-1 Roast | [`roast-grille.md`](design/roast-grille.md) — 4 captures notées + correction mesurable par capture *(nouveau)* |
| e2-2 Pitch, persona, flow | `pitch.md`, `persona.md`, `user-flow.md` |
| e2-3 Brief | `brief.md` |
| e2-4 / e2-5 Wireframes et 3 designs | `wireframes_3designs.pdf` + [`maquettes/`](design/maquettes/) `01-sobre.png`, `02-chaleureuse.png`, `03-audacieuse.png` *(nouveau)* |
| e2-5 Pour les rapides | [`palette.md`](design/palette.md) *(nouveau)* |
| e2-6 Critique | `critique_et_choix.md` |
| s08 Contrastes | `contraste.md` |
| e2-7 Tests utilisateurs | `observation.md` — à remplir après le test avec un·e camarade (l'IA n'a pas le droit d'inventer ce qu'un testeur dit). |

### Code E3 — à la racine

| Fiche | Ce qui a été fait |
|---|---|
| e3-1 Maquette en vrai | `index.html` + `style.css` : tokens `:root`, écran liste Sobre, header, footer, barre du bas. |
| e3-2 Ma base JSON | `data.json` : 108 fiches. |
| e3-3 Fetch et cartes | `charger()` dans `app.js` : `fetch("data.json")`, skeleton pendant le chargement, message d'erreur dans `#statut`. |
| e3-4 Recherche et formulaire | Recherche à chaque lettre, panneau de filtres, puces, message 0 résultat, formulaire « Ajouter une destination » avec 4 règles. |
| e3-5 Micro-interactions | Hover, fondu, feedback de clic, skeleton, `prefers-reduced-motion`. |
| s14 Sprint 1 | Icônes SVG, état des lieux et journal IA dans ce README. |
