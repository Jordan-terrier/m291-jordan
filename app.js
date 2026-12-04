// =========================================================
// VISIT — Où partir ?   ·   projet M291
// Trajet des données :
//   data.json → fetch → tableau « destinations » en mémoire → cartes dans la page
// Architecture canonique du cours : un seul fichier JS, chargé avec defer.
// Pas de module, pas de librairie, pas de framework.
// =========================================================


// ---------- 1. Les boîtes (la mémoire) ----------

let destinations = [];          // la pile chargée depuis data.json (+ les ajouts du formulaire)
let favoris = lireFavoris();    // les id gardés de côté (sauvés dans le navigateur)
let aComparer = [];             // les id cochés dans la page Favoris
let dernierAjout = null;        // id de la destination ajoutée (pour la faire arriver en fondu)
let resultatsActuels = [];      // ce qui est affiché en ce moment (pour « Surprends-moi »)

const BUDGET_MAX = 3000;        // tout en haut du curseur = « peu importe »

// Les codes du JSON → les mots affichés à l'écran
const SAISONS = { printemps: "Printemps", ete: "Été", automne: "Automne", hiver: "Hiver" };
const TYPES = { plage: "Plage", montagne: "Montagne", ville: "Ville", nature: "Nature" };
const DUREES = { weekend: "Week-end", semaine: "Une semaine", long: "Deux semaines et plus" };


// ---------- 2. On attrape les éléments de la page ----------

const zone = document.getElementById("liste");
const statut = document.getElementById("statut");
const champ = document.getElementById("recherche");
const panneau = document.getElementById("panneau-filtres");
const boutonFiltres = document.getElementById("bouton-filtres");
const tri = document.getElementById("tri");
const zoneVide = document.getElementById("vide");
const formulaire = document.getElementById("formulaire");
const zoneErreurs = document.getElementById("erreurs");
const zoneSucces = document.getElementById("succes");
const dialogue = document.getElementById("detail");


// ---------- 3. Charger les données (fetch) ----------

async function charger() {
  // Pendant l'attente : un texte ET des rectangles gris qui pulsent (skeleton)
  statut.textContent = "Chargement des destinations…";
  afficherSquelettes(4);

  try {
    const reponse = await fetch("data.json");   // pas de « / » devant : sinon 404 sur GitHub Pages
    if (!reponse.ok) {
      throw new Error("Réponse pas OK : " + reponse.status);
    }
    destinations = await reponse.json();
    console.log(destinations);
    statut.textContent = "";
    remplirSuggestions();
    afficherCoupsDeCoeur();
    appliquer(true);                // true = les cartes arrivent en fondu
  } catch (erreur) {
    zone.textContent = "";
    if (location.protocol === "file:") {
      // Double-clic sur index.html : le navigateur interdit à fetch de lire un autre fichier
      statut.textContent = "Erreur : la page est ouverte en double-clic, alors le navigateur bloque la lecture de data.json. " +
        "Ouvre l'app avec Live Server dans VS Code (clic droit sur index.html → Open with Live Server) ou à son adresse GitHub Pages.";
    } else {
      statut.textContent = "Erreur : impossible de charger les destinations. Vérifie ta connexion, puis recharge la page.";
    }
    statut.classList.add("statut-erreur");
    document.getElementById("nb-resultats").textContent = "";
    console.log(erreur);
  }
}

function afficherSquelettes(nombre) {
  zone.textContent = "";
  for (let i = 0; i < nombre; i = i + 1) {
    const bloc = document.createElement("div");
    bloc.className = "squelette";
    bloc.setAttribute("aria-hidden", "true");
    zone.appendChild(bloc);
  }
}


// ---------- 4. Petit outil pour créer un élément ----------

// el("p", "meta", "Montagne") → <p class="meta">Montagne</p>
// textContent (et jamais innerHTML) : un texte tapé dans le formulaire reste du texte.
function el(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte !== undefined) element.textContent = texte;
  return element;
}

function icone(nom, taille) {
  const image = document.createElement("img");
  image.src = "icones/" + nom + ".svg";
  image.alt = "";                     // décorative : le texte à côté dit déjà tout
  image.width = taille;
  image.height = taille;
  return image;
}

// « Zürich » → « zurich » : la recherche marche avec ou sans accents ni majuscules
function simplifier(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ø/g, "o");
}

function texteSaisons(d) {
  if (d.saisons.length === 0) return "saison inconnue";
  return d.saisons.map(function (s) { return SAISONS[s]; }).join(", ");
}

function texteDistance(d) {
  return d.distance === null ? "distance inconnue" : d.distance + " km";
}


// ---------- 5. Lire les filtres et trouver les destinations qui correspondent ----------

function cochees(nom) {
  const cases = panneau.querySelectorAll('input[name="' + nom + '"]:checked');
  return Array.from(cases).map(function (c) { return c.value; });
}

function lireFiltres() {
  return {
    texte: simplifier(champ.value.trim()),
    budget: Number(panneau.elements.budget.value),
    saisons: cochees("saison"),
    duree: panneau.querySelector('input[name="duree"]:checked').value,
    types: cochees("type"),
    distance: Number(panneau.elements.distance.value)   // 0 = peu importe
  };
}

function correspond(d, f) {
  if (f.texte !== "" && !simplifier(d.nom + ", " + d.pays).includes(f.texte)) return false;
  if (f.budget < BUDGET_MAX && d.budget > f.budget) return false;
  if (f.saisons.length > 0 && !d.saisons.some(function (s) { return f.saisons.includes(s); })) return false;
  if (f.duree !== "" && d.duree !== f.duree) return false;
  if (f.types.length > 0 && !f.types.includes(d.type)) return false;
  if (f.distance > 0 && (d.distance === null || d.distance > f.distance)) return false;
  return true;
}

function compter(f) {
  return destinations.filter(function (d) { return correspond(d, f); }).length;
}

// La liste des filtres actifs : sert aux puces ET au message « aucun résultat ».
// Chaque filtre sait : son texte, comment le retirer du formulaire,
// et à quoi ressembleraient les filtres sans lui (pour compter).
function filtresActifs(f) {
  const actifs = [];

  if (f.budget < BUDGET_MAX) {
    actifs.push({
      texte: "≤ " + f.budget + " CHF",
      retirer: function () { panneau.elements.budget.value = BUDGET_MAX; },
      sans: Object.assign({}, f, { budget: BUDGET_MAX })
    });
  }
  for (const s of f.saisons) {
    actifs.push({
      texte: SAISONS[s],
      retirer: function () { decocher("saison", s); },
      sans: Object.assign({}, f, { saisons: f.saisons.filter(function (x) { return x !== s; }) })
    });
  }
  if (f.duree !== "") {
    actifs.push({
      texte: DUREES[f.duree],
      retirer: function () { panneau.querySelector('input[name="duree"][value=""]').checked = true; },
      sans: Object.assign({}, f, { duree: "" })
    });
  }
  for (const t of f.types) {
    actifs.push({
      texte: TYPES[t],
      retirer: function () { decocher("type", t); },
      sans: Object.assign({}, f, { types: f.types.filter(function (x) { return x !== t; }) })
    });
  }
  if (f.distance > 0) {
    actifs.push({
      texte: "< " + f.distance + " km",
      retirer: function () { panneau.elements.distance.value = "0"; },
      sans: Object.assign({}, f, { distance: 0 })
    });
  }
  return actifs;
}

function decocher(nom, valeur) {
  panneau.querySelector('input[name="' + nom + '"][value="' + valeur + '"]').checked = false;
}

function trier(liste) {
  if (tri.value === "budget") {
    liste.sort(function (a, b) { return a.budget - b.budget; });
  } else if (tri.value === "distance") {
    liste.sort(function (a, b) { return (a.distance ?? Infinity) - (b.distance ?? Infinity); });
  } else {
    liste.sort(function (a, b) { return a.nom.localeCompare(b.nom, "fr"); });
  }
  // Les destinations ajoutées par le formulaire restent en tête de liste
  liste.sort(function (a, b) { return (b.ajoutee ? 1 : 0) - (a.ajoutee ? 1 : 0); });
}


// ---------- 6. Afficher : la fonction centrale ----------

// À chaque lettre, chaque case cochée, chaque tri : on refait la liste
// à partir de la pile en mémoire (on ne relance PAS fetch).
function appliquer(animer) {
  const f = lireFiltres();
  const resultats = destinations.filter(function (d) { return correspond(d, f); });
  trier(resultats);
  resultatsActuels = resultats;

  afficher(resultats, animer);

  const actifs = filtresActifs(f);
  afficherPuces(actifs);
  document.getElementById("nb-filtres").textContent = actifs.length;
  document.getElementById("budget-sortie").textContent = f.budget < BUDGET_MAX ? f.budget + " CHF" : "Peu importe";

  const n = resultats.length;
  const cherche = f.texte !== "" || actifs.length > 0;
  document.getElementById("titre-resultats").textContent = cherche ? "Tes résultats" : "Toutes les destinations";
  document.getElementById("coups-de-coeur").hidden = cherche;
  document.getElementById("nb-resultats").textContent =
    n + (n > 1 ? " résultats" : " résultat") + " sur " + destinations.length;
  document.getElementById("voir-resultats").textContent =
    n > 0 ? "Voir les " + n + " résultats" : "Aucun résultat";

  if (n === 0) {
    expliquerVide(f, actifs);
  } else {
    zoneVide.hidden = true;
  }
}

function afficher(resultats, animer) {
  zone.textContent = "";
  for (const d of resultats) {
    zone.appendChild(creerCarte(d, animer || d.id === dernierAjout));
  }
  dernierAjout = null;
}

function creerCarte(d, animer) {
  const carte = el("article", "carte");
  if (animer) carte.classList.add("arrivee");

  const photo = el("div", "photo photo-" + d.type);
  photo.appendChild(icone(d.type, 32));

  const corps = el("div", "carte-corps");
  const titre = el("h2", "carte-titre");
  const lien = el("button", "carte-lien", d.nom + ", " + d.pays);
  lien.type = "button";
  lien.addEventListener("click", function () { ouvrirDetail(d); });
  titre.appendChild(lien);
  corps.appendChild(titre);
  corps.appendChild(el("p", "meta", TYPES[d.type] + " · " + texteSaisons(d) + " · " + texteDistance(d)));
  if (d.ajoutee) corps.appendChild(el("span", "etiquette-ajout", "Ajoutée par toi"));

  const prix = el("p", "prix");
  prix.appendChild(el("small", "", "dès"));
  prix.appendChild(document.createTextNode(d.budget + " CHF"));

  carte.appendChild(photo);
  carte.appendChild(corps);
  carte.appendChild(prix);
  carte.appendChild(creerBoutonCoeur(d));
  return carte;
}

function afficherPuces(actifs) {
  const ul = document.getElementById("puces");
  ul.textContent = "";
  for (const filtre of actifs) {
    const li = document.createElement("li");
    const puce = el("button", "puce", filtre.texte);
    puce.type = "button";
    puce.setAttribute("aria-label", "Retirer le filtre " + filtre.texte);
    puce.appendChild(icone("fermer", 16));
    puce.addEventListener("click", function () {
      filtre.retirer();
      appliquer(false);
      champ.focus();
    });
    li.appendChild(puce);
    ul.appendChild(li);
  }
}

// Écran « Aucun résultat » : on dit QUEL filtre bloque, et on propose de l'enlever.
function expliquerVide(f, actifs) {
  zoneVide.hidden = false;
  const raison = document.getElementById("vide-raison");
  const elargir = document.getElementById("vide-elargir");
  elargir.hidden = true;

  // On cherche le filtre qui, une fois enlevé, redonne le plus de résultats
  let meilleur = null;
  let meilleurNombre = 0;
  for (const filtre of actifs) {
    const nombre = compter(filtre.sans);
    if (nombre > meilleurNombre) {
      meilleur = filtre;
      meilleurNombre = nombre;
    }
  }

  if (meilleur) {
    raison.textContent = "Le filtre « " + meilleur.texte + " » est le plus restrictif : sans lui, tu verrais " +
      meilleurNombre + (meilleurNombre > 1 ? " destinations." : " destination.");
    elargir.textContent = "Retirer « " + meilleur.texte + " »";
    elargir.hidden = false;
    elargir.onclick = function () {
      meilleur.retirer();
      appliquer(false);
    };
  } else if (f.texte !== "") {
    // C'est le mot tapé qui ne trouve rien
    raison.textContent = "Ta recherche « " + champ.value.trim() + " » ne trouve aucune destination" +
      (actifs.length > 0 ? " avec ces filtres." : ".") + " Vérifie l'orthographe ou essaie un nom de pays.";
  } else {
    raison.textContent = "Plusieurs filtres bloquent en même temps. Réinitialise les filtres pour repartir de toutes les destinations.";
  }
}


// ---------- 6 bis. Propositions : suggestions, coups de cœur, idées, surprise ----------

// La liste qui s'ouvre sous le champ de recherche (<datalist>) : « Lisbonne, Portugal », « Italie »…
function remplirSuggestions() {
  const liste = document.getElementById("suggestions");
  liste.textContent = "";
  const textes = new Set();
  for (const d of destinations) {
    textes.add(d.nom + ", " + d.pays);
    textes.add(d.pays);
  }
  for (const texte of Array.from(textes).sort(function (a, b) { return a.localeCompare(b, "fr"); })) {
    const option = document.createElement("option");
    option.value = texte;
    liste.appendChild(option);
  }
}

// Les destinations marquées "populaire": true dans data.json, en grandes cartes qu'on fait défiler
function afficherCoupsDeCoeur() {
  const ul = document.getElementById("liste-coups");
  ul.textContent = "";
  const populaires = destinations.filter(function (d) { return d.populaire; });
  for (const d of populaires) {
    const li = document.createElement("li");
    const bouton = el("button", "coup photo-" + d.type);
    bouton.type = "button";
    bouton.appendChild(icone(d.type, 40));
    bouton.appendChild(el("span", "coup-nom", d.nom));
    bouton.appendChild(el("span", "coup-meta", d.pays + " · dès " + d.budget + " CHF"));
    bouton.addEventListener("click", function () { ouvrirDetail(d); });
    li.appendChild(bouton);
    ul.appendChild(li);
  }
}

// Chaque idée = une combinaison de filtres toute prête
const IDEES = {
  "plage-ete": { types: ["plage"], saisons: ["ete"] },
  "montagne-hiver": { types: ["montagne"], saisons: ["hiver"] },
  "petit-budget": { budget: 400 },
  "tout-pres": { duree: "weekend", distance: "500" },
  "city-trip": { types: ["ville"], duree: "weekend" },
  "nature": { types: ["nature"] },
  "grand-voyage": { duree: "long" }
};

function appliquerIdee(nom) {
  const idee = IDEES[nom];
  panneau.reset();
  champ.value = "";
  if (idee.budget) panneau.elements.budget.value = idee.budget;
  if (idee.duree) panneau.querySelector('input[name="duree"][value="' + idee.duree + '"]').checked = true;
  if (idee.distance) panneau.elements.distance.value = idee.distance;
  for (const s of idee.saisons || []) panneau.querySelector('input[name="saison"][value="' + s + '"]').checked = true;
  for (const t of idee.types || []) panneau.querySelector('input[name="type"][value="' + t + '"]').checked = true;
  appliquer(true);
  const titre = document.getElementById("titre-resultats");
  titre.scrollIntoView({ behavior: "smooth", block: "start" });
  titre.focus({ preventScroll: true });
}

for (const bouton of document.querySelectorAll(".idee")) {
  bouton.addEventListener("click", function () { appliquerIdee(bouton.dataset.idee); });
}

// « Surprends-moi » : une destination au hasard parmi celles qui correspondent aux filtres
document.getElementById("surprise").addEventListener("click", function () {
  if (resultatsActuels.length === 0) return;
  const hasard = Math.floor(Math.random() * resultatsActuels.length);
  ouvrirDetail(resultatsActuels[hasard]);
});


// ---------- 7. Favoris (gardés dans le navigateur) ----------

function lireFavoris() {
  try {
    const texte = localStorage.getItem("visit-favoris");
    return texte ? JSON.parse(texte) : [];
  } catch (e) {
    return [];   // navigation privée stricte : les favoris marchent quand même, jusqu'au rechargement
  }
}

function sauverFavoris() {
  try {
    localStorage.setItem("visit-favoris", JSON.stringify(favoris));
  } catch (e) {
    console.log("Favoris non sauvegardés :", e);
  }
}

function estFavori(d) {
  return favoris.includes(d.id);
}

function basculerFavori(d) {
  if (estFavori(d)) {
    favoris = favoris.filter(function (id) { return id !== d.id; });
    aComparer = aComparer.filter(function (id) { return id !== d.id; });
  } else {
    favoris.push(d.id);
  }
  sauverFavoris();
  majCompteurs();
  majTousLesCoeurs();
}

function creerBoutonCoeur(d) {
  const bouton = el("button", "bouton-coeur");
  bouton.type = "button";
  bouton.dataset.id = d.id;
  bouton.appendChild(icone("coeur", 24));
  majCoeur(bouton, d);
  bouton.addEventListener("click", function () {
    basculerFavori(d);
    // Feedback de clic : le cœur « bat » une fois
    bouton.classList.remove("pris");
    void bouton.offsetWidth;          // relance l'animation même sur deux clics rapides
    bouton.classList.add("pris");
  });
  return bouton;
}

function majCoeur(bouton, d) {
  const dedans = estFavori(d);
  bouton.setAttribute("aria-pressed", dedans ? "true" : "false");
  bouton.setAttribute("aria-label", dedans ? "Retirer " + d.nom + " des favoris" : "Ajouter " + d.nom + " aux favoris");
  bouton.querySelector("img").src = dedans ? "icones/coeur-plein.svg" : "icones/coeur.svg";
}

// Met à jour tous les cœurs sans refaire la liste (le focus clavier reste en place)
function majTousLesCoeurs() {
  for (const bouton of document.querySelectorAll(".bouton-coeur")) {
    const d = destinations.find(function (x) { return String(x.id) === bouton.dataset.id; });
    if (d) majCoeur(bouton, d);
  }
}

function majCompteurs() {
  const nombre = listeFavoris().length;
  for (const compteur of document.querySelectorAll(".compteur-favoris")) {
    compteur.textContent = nombre;
  }
}

// Les favoris qui existent vraiment (un ajout du formulaire disparaît au rechargement)
function listeFavoris() {
  return favoris
    .map(function (id) { return destinations.find(function (d) { return d.id === id; }); })
    .filter(Boolean);
}


// ---------- 8. Écran Favoris + comparaison ----------

function afficherFavoris() {
  const ul = document.getElementById("liste-favoris");
  ul.textContent = "";
  const liste = listeFavoris();
  document.getElementById("favoris-vide").hidden = liste.length > 0;

  for (const d of liste) {
    const li = el("li", "favori");

    const caseId = "comparer-" + d.id;
    const coche = document.createElement("input");
    coche.type = "checkbox";
    coche.id = caseId;
    coche.checked = aComparer.includes(d.id);
    coche.addEventListener("change", function () {
      if (coche.checked) {
        aComparer.push(d.id);
      } else {
        aComparer = aComparer.filter(function (id) { return id !== d.id; });
      }
      afficherFavoris();
      document.getElementById(caseId).focus();
    });
    // 3 destinations maximum dans le tableau
    if (!coche.checked && aComparer.length >= 3) coche.disabled = true;

    const photo = el("div", "photo photo-" + d.type);
    photo.appendChild(icone(d.type, 26));

    const texte = el("div", "");
    const label = el("label", "");
    label.htmlFor = caseId;
    label.appendChild(el("p", "favori-nom", d.nom));
    texte.appendChild(label);
    texte.appendChild(el("p", "meta", TYPES[d.type] + " · " + d.budget + " CHF"));

    const retirer = el("button", "bouton-icone");
    retirer.type = "button";
    retirer.setAttribute("aria-label", "Retirer " + d.nom + " des favoris");
    retirer.appendChild(icone("fermer", 22));
    retirer.addEventListener("click", function () {
      basculerFavori(d);
      afficherFavoris();
    });

    li.appendChild(coche);
    li.appendChild(photo);
    li.appendChild(texte);
    li.appendChild(retirer);
    ul.appendChild(li);
  }

  afficherComparaison();
}

function afficherComparaison() {
  const choisis = aComparer
    .map(function (id) { return destinations.find(function (d) { return d.id === id; }); })
    .filter(Boolean);
  const section = document.getElementById("comparaison");
  section.hidden = choisis.length < 2;
  if (choisis.length < 2) return;

  const table = document.getElementById("tableau-comparaison");
  table.textContent = "";

  // En-tête : Critère | destination 1 | destination 2 | …
  const thead = document.createElement("thead");
  const ligneTitre = document.createElement("tr");
  ligneTitre.appendChild(el("th", "", "Critère"));
  for (const d of choisis) ligneTitre.appendChild(el("th", "", d.nom));
  thead.appendChild(ligneTitre);
  table.appendChild(thead);

  // Repère sur la meilleure valeur : écrit en toutes lettres, pas seulement en couleur
  const budgetMin = Math.min.apply(null, choisis.map(function (d) { return d.budget; }));
  const distances = choisis.filter(function (d) { return d.distance !== null; }).map(function (d) { return d.distance; });
  const distanceMin = distances.length > 0 ? Math.min.apply(null, distances) : null;

  const criteres = [
    ["Budget", function (d) { return d.budget + " CHF"; }, function (d) { return d.budget === budgetMin; }, " ✔ le moins cher"],
    ["Saison", texteSaisons],
    ["Durée", function (d) { return d.dureeConseillee; }],
    ["Distance", texteDistance, function (d) { return d.distance === distanceMin; }, " ✔ la plus proche"],
    ["Type", function (d) { return TYPES[d.type]; }]
  ];

  const tbody = document.createElement("tbody");
  for (const critere of criteres) {
    const ligne = document.createElement("tr");
    const entete = el("th", "", critere[0]);
    entete.scope = "row";
    ligne.appendChild(entete);
    for (const d of choisis) {
      const cellule = el("td", "", critere[1](d));
      if (critere[2] && critere[2](d)) {
        cellule.className = "meilleur";
        cellule.textContent = cellule.textContent + critere[3];
      }
      ligne.appendChild(cellule);
    }
    tbody.appendChild(ligne);
  }
  table.appendChild(tbody);
}


// ---------- 9. Écran Détail (dans un <dialog>) ----------

function ouvrirDetail(d) {
  const contenu = document.getElementById("detail-contenu");
  contenu.textContent = "";

  const photo = el("div", "detail-photo photo-" + d.type);
  photo.appendChild(icone(d.type, 56));
  contenu.appendChild(photo);

  const titre = el("h2", "", d.nom + ", " + d.pays);
  titre.id = "detail-titre";
  contenu.appendChild(titre);

  const etiquettes = el("ul", "etiquettes");
  etiquettes.appendChild(el("li", "", TYPES[d.type]));
  for (const s of d.saisons) etiquettes.appendChild(el("li", "", SAISONS[s]));
  if (d.budget < 400) etiquettes.appendChild(el("li", "", "Petit budget"));
  contenu.appendChild(etiquettes);

  // Informations clés en lignes (comme la maquette)
  const infos = el("dl", "infos");
  const lignes = [
    ["Budget", d.budget === d.budgetMax ? d.budget + " CHF" : d.budget + " – " + d.budgetMax + " CHF"],
    ["Meilleure saison", texteSaisons(d)],
    ["Durée conseillée", d.dureeConseillee],
    ["Distance", texteDistance(d)],
    ["Type", TYPES[d.type]]
  ];
  for (const ligne of lignes) {
    const bloc = document.createElement("div");
    bloc.appendChild(el("dt", "", ligne[0]));
    bloc.appendChild(el("dd", "", ligne[1]));
    infos.appendChild(bloc);
  }
  contenu.appendChild(infos);

  contenu.appendChild(el("p", "", d.description));

  if (d.aVoir.length > 0) {
    contenu.appendChild(el("h3", "", "À voir sur place"));
    const ul = el("ul", "a-voir");
    for (const lieu of d.aVoir) ul.appendChild(el("li", "", lieu));
    contenu.appendChild(ul);
  }

  // Boutons Ajouter aux favoris + Comparer
  const actions = el("div", "detail-actions");
  const boutonFavori = el("button", "bouton");
  boutonFavori.type = "button";
  majBoutonFavori(boutonFavori, d);
  boutonFavori.addEventListener("click", function () {
    basculerFavori(d);
    majBoutonFavori(boutonFavori, d);
    // Feedback de clic : le bouton confirme pendant 1 seconde
    if (estFavori(d)) {
      boutonFavori.classList.add("confirme");
      setTimeout(function () { boutonFavori.classList.remove("confirme"); }, 1000);
    }
  });

  const boutonComparer = el("button", "bouton bouton-contour", "Comparer");
  boutonComparer.type = "button";
  boutonComparer.addEventListener("click", function () {
    if (!estFavori(d)) basculerFavori(d);
    if (!aComparer.includes(d.id) && aComparer.length < 3) aComparer.push(d.id);
    dialogue.close();
    location.hash = "favoris";
  });

  actions.appendChild(boutonFavori);
  actions.appendChild(boutonComparer);
  contenu.appendChild(actions);

  dialogue.showModal();
  dialogue.scrollTop = 0;
}

function majBoutonFavori(bouton, d) {
  bouton.textContent = "";
  if (estFavori(d)) {
    bouton.appendChild(icone("coeur-blanc", 20));
    bouton.appendChild(document.createTextNode(" Dans mes favoris ✓"));
  } else {
    bouton.appendChild(icone("coeur-blanc", 20));
    bouton.appendChild(document.createTextNode(" Ajouter aux favoris"));
  }
}

document.getElementById("fermer-detail").addEventListener("click", function () {
  dialogue.close();
});

// Clic sur le fond gris autour de la fiche = fermer
dialogue.addEventListener("click", function (e) {
  if (e.target === dialogue) dialogue.close();
});


// ---------- 10. Navigation entre Liste et Favoris ----------

function montrerVue() {
  const vue = location.hash === "#favoris" ? "favoris" : "liste";
  document.getElementById("vue-liste").hidden = vue !== "liste";
  document.getElementById("vue-favoris").hidden = vue !== "favoris";
  for (const lien of document.querySelectorAll("[data-vue]")) {
    if (lien.dataset.vue === vue) {
      lien.setAttribute("aria-current", "page");
    } else {
      lien.removeAttribute("aria-current");
    }
  }
  if (vue === "favoris") {
    afficherFavoris();
  } else if (destinations.length > 0) {
    appliquer(false);         // les cœurs retirés dans Favoris se mettent à jour
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", montrerVue);


// ---------- 11. Événements : recherche, filtres, tri ----------

// input = à chaque lettre tapée
champ.addEventListener("input", function () { appliquer(false); });

// change = à chaque case cochée, curseur bougé, choix dans une liste
panneau.addEventListener("input", function () { appliquer(false); });
tri.addEventListener("change", function () { appliquer(false); });

// Le panneau n'envoie rien : Entrée ne doit pas recharger la page
panneau.addEventListener("submit", function (e) { e.preventDefault(); });

boutonFiltres.addEventListener("click", function () {
  const ouvert = panneau.classList.toggle("ouvert");
  boutonFiltres.setAttribute("aria-expanded", ouvert ? "true" : "false");
});

function fermerFiltres() {
  panneau.classList.remove("ouvert");
  boutonFiltres.setAttribute("aria-expanded", "false");
  boutonFiltres.focus();
}
document.getElementById("fermer-filtres").addEventListener("click", fermerFiltres);
document.getElementById("voir-resultats").addEventListener("click", fermerFiltres);

document.getElementById("reinitialiser").addEventListener("click", function () {
  panneau.reset();
  appliquer(false);
});

document.getElementById("vide-reinitialiser").addEventListener("click", function () {
  panneau.reset();
  champ.value = "";
  appliquer(false);
  champ.focus();
});


// ---------- 12. Formulaire : ajouter une destination ----------

const boutonAjouter = document.getElementById("bouton-ajouter");
const zoneFormulaire = document.getElementById("zone-formulaire");

boutonAjouter.addEventListener("click", function () {
  zoneFormulaire.hidden = !zoneFormulaire.hidden;
  boutonAjouter.setAttribute("aria-expanded", zoneFormulaire.hidden ? "false" : "true");
  if (!zoneFormulaire.hidden) document.getElementById("nom").focus();
});

formulaire.addEventListener("submit", function (e) {
  e.preventDefault();       // sinon la page recharge et les cartes disparaissent

  const data = new FormData(formulaire);
  const nom = (data.get("nom") || "").trim();
  const pays = (data.get("pays") || "").trim();
  const type = data.get("type") || "";
  const budgetTexte = (data.get("budget") || "").trim();
  const budget = Number(budgetTexte);

  // Les règles de validation : [champ, message]
  const fautes = [];
  if (nom.length < 2) {
    fautes.push(["nom", "Le nom doit faire au moins 2 lettres."]);
  } else if (destinations.some(function (d) { return simplifier(d.nom) === simplifier(nom); })) {
    fautes.push(["nom", "« " + nom + " » est déjà dans la liste."]);
  }
  if (pays.length < 2) {
    fautes.push(["pays", "Indique le pays (au moins 2 lettres)."]);
  }
  if (!TYPES[type]) {
    fautes.push(["type-ajout", "Choisis un type de voyage."]);
  }
  if (budgetTexte === "" || !Number.isInteger(budget) || budget < 50 || budget > 5000) {
    fautes.push(["budget-ajout", "Le budget doit être un nombre entier entre 50 et 5000 CHF."]);
  }

  // On remet tout à zéro avant d'afficher les nouvelles erreurs
  zoneErreurs.textContent = "";
  zoneSucces.textContent = "";
  for (const id of ["nom", "pays", "type-ajout", "budget-ajout"]) {
    document.getElementById(id).removeAttribute("aria-invalid");
  }

  if (fautes.length > 0) {
    // Pas de rouge seul : le mot « Erreur » + la liste des phrases, toujours au même endroit
    zoneErreurs.appendChild(el("p", "", fautes.length > 1 ? "Erreur : " + fautes.length + " champs à corriger" : "Erreur : 1 champ à corriger"));
    const ul = document.createElement("ul");
    for (const faute of fautes) {
      ul.appendChild(el("li", "", faute[1]));
      document.getElementById(faute[0]).setAttribute("aria-invalid", "true");
    }
    zoneErreurs.appendChild(ul);
    document.getElementById(fautes[0][0]).focus();
    return;
  }

  // Tout est bon : on ajoute la destination EN MÉMOIRE, en tête de la pile.
  // Elle disparaît au rechargement : le navigateur n'écrit pas dans data.json.
  const nouvelle = {
    id: Date.now(),
    nom: nom,
    pays: pays,
    type: type,
    saisons: [],
    budget: budget,
    budgetMax: budget,
    duree: "",
    dureeConseillee: "à définir",
    distance: null,
    description: "Destination ajoutée par toi. Pas encore de description : parle-s-en avec tes amis !",
    aVoir: [],
    ajoutee: true
  };
  destinations.unshift(nouvelle);
  dernierAjout = nouvelle.id;
  appliquer(false);
  majCompteurs();

  formulaire.reset();
  zoneSucces.textContent = "« " + nom + " » est ajoutée en tête de la liste (jusqu'au rechargement de la page).";
});


// ---------- 13. Démarrage ----------

majCompteurs();
montrerVue();
charger().then(function () {
  majCompteurs();
  if (location.hash === "#favoris") afficherFavoris();
});
