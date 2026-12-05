let table_plante = [];
let idmodification = null;
let id_supprimer = null;
let requeteMeteo = 0;
const dialog = document.getElementById("dialogPlante");
const btnAjouter = document.getElementById("ouvrir_dialog");
const btnAnnuler = document.getElementById("btnAnnuler");
const dialog_confirmation = document.getElementById("dialog_supprimer");
const Annuler_supprimer = document.getElementById("Annuler_supprimer");
const supprimer_plante = document.getElementById("supprimer_plante");
const button_recherche = document.getElementById("btn_recherche");
const categorie_plante = document.getElementById("categorie_plante");
const tri_plante = document.getElementById("tri_plante");
const titre_modifier = document.getElementById("titre_modifier");
const text_modifier = document.getElementById("text_modifier");
const form = document.querySelector(".form-plante");
const btnActualiserMeteo = document.getElementById("actualiser_meteo");
const ville_rechrche = document.getElementById("ville");
const ville_metio = document.querySelector(".ville-meteo");
// Regex
const nomregex = /^[a-zA-ZÀ-ÿ\s'-]{3,30}$/;
const regexScientifique = /^[a-zA-ZÀ-ÿ\s.-]{3,50}$/;
const regexPrix = /^\d+(\.\d{1,2})?$/;
const regexQuantite = /^\d+$/;
const regexImage = /^https?:\/\/.+/;

const inputNom = document.getElementById("nom");
const inputScientifique = document.getElementById("scientificName");
const inputPrix = document.getElementById("prix");
const inputQuantite = document.getElementById("quantite");
const inputImage = document.getElementById("image");

const erreurNom = document.getElementById("Ereur_nom");
const erreurScientifique = document.getElementById("Ereur_nomscientifique");
const erreurPrix = document.getElementById("Ereur_prix");
const erreurQuantite = document.getElementById("Ereur_quantite");
const erreurImage = document.getElementById("Erreur_image");
const erreurCategorie = document.getElementById("Ereur_categorie");
const erreurExposition = document.getElementById("Ereur_exposition");

// la function dr recuperplante
async function Recupererplante() {
  try {
    const response = await fetch("./plants.json");
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des données");
    }
    const Plantes = await response.json();
    table_plante.push(...Plantes.plants);
    console.log(Plantes.plants);

    affichage(table_plante);
    statistique();
    Stock_critique();
  } catch (error) {
    console.log(error.message);
  }
}
Recupererplante();

//   la function d ajouter
function ajouter() {
  const image = document.querySelector("#image").value.trim();
  const category = document.querySelector("#categorie").value.trim();
  const nom = document.querySelector("#nom").value.trim();
  const prix = document.querySelector("#prix").value.trim();
  const exposition = document.querySelector("#exposition").value.trim();
  const quantite = document.querySelector("#quantite").value.trim();
  const scientificName = document.querySelector("#scientificName").value.trim();

  if (
    !validation(
      nom,
      scientificName,
      quantite,
      prix,
      image,
      exposition,
      category,
    )
  ) {
    return;
  }

  if (idmodification == null) {
    const plante_ajouter = {
      name: nom, //
      scientificName: scientificName,
      category: category,
      exposition: exposition,
      price: Number(prix),
      quantity: Number(quantite),
      image: image,
      id: crypto.randomUUID(),
    };
    console.log("prix type", typeof prix);
    table_plante.push(plante_ajouter);
  } else {
    const plante = table_plante.find(function (d) {
      return d.id == idmodification;
    });
    if (plante) {
      ((plante.name = nom),
        (plante.scientificName = scientificName),
        (plante.category = category),
        (plante.exposition = exposition),
        (plante.price = Number(prix)),
        (plante.quantity = Number(quantite)),
        (plante.image = image));
    }
    idmodification = null;
  }
  console.log("prix type", typeof prix);
  form.reset();
  console.log(table_plante);
  dialog.close();
  actualiserInterface()
  erreurNom.textContent = "";
  erreurScientifique.textContent = "";
  erreurQuantite.textContent = "";
  erreurPrix.textContent = "";
  erreurImage.textContent = "";
}
// la modification
function modification(plante) {
  document.getElementById("nom").value = plante.name;
  document.getElementById("scientificName").value = plante.scientificName;
  document.getElementById("quantite").value = plante.quantity;
  document.getElementById("categorie").value = plante.category;
  document.getElementById("prix").value = plante.price;
  document.getElementById("exposition").value = plante.exposition;
  document.getElementById("image").value = plante.image || "";

  titre_modifier.textContent = "Modifier une plante";
  text_modifier.textContent =
    "Mettez à jour les informations de votre plante et gardez votre collection toujours à jour.";

  idmodification = plante.id;
}
// la function de suprimer
function supprimer(ID) {
  table_plante = table_plante.filter((plante) => {
    return plante.id !== ID;
  });
}
// validation de form
function validation(
  nom,
  scientificName,
  quantite,
  prix,
  image,
  exposition,
  category,
) {
  erreurNom.textContent = "";
  erreurScientifique.textContent = "";
  erreurQuantite.textContent = "";
  erreurPrix.textContent = "";
  erreurImage.textContent = "";
  erreurCategorie.textContent = "";
  erreurExposition.textContent = "";

  if (!nomregex.test(nom)) {
    erreurNom.textContent = "Le nom est invalide";
    return false;
  }

  if (!regexScientifique.test(scientificName)) {
    erreurScientifique.textContent = "Le nom scientifique est invalide";
    return false;
  }

  if (!regexQuantite.test(quantite)) {
    erreurQuantite.textContent = "La quantité est invalide";
    return false;
  }

  if (!regexPrix.test(prix) || Number(prix) <= 0) {
    erreurPrix.textContent = "Le prix est invalide";
    return false;
  }
  if (exposition == "") {
    erreurExposition.textContent = "Veuillez choisir une exposition.";
    return false;
  }
  if (category == "") {
    erreurCategorie.textContent = "Veuillez choisir une catégorie.";
    return false;
  }
  if (image !== "" && !regexImage.test(image)) {
    erreurImage.textContent = "Veuillez saisir une URL valide.";
    return false;
  }

  return true;
}
// la function d affichage
function affichage(table) {
  const list_plante = document.querySelector("#list_plante");
  const messageAucune = document.querySelector(".Aucune");

  list_plante.innerHTML = "";

  if (table.length === 0) {
    messageAucune.classList.add("visible");

    if (table_plante.length === 0) {
      messageAucune.querySelector("h3").textContent =
        "Votre inventaire est vide";

      messageAucune.querySelector("p").textContent =
        "Ajoutez votre première plante pour commencer.";
    } else {
      messageAucune.querySelector("h3").textContent = "Aucune plante trouvée";

      messageAucune.querySelector("p").textContent =
        "Essayez un autre mot-clé ou modifiez vos filtres.";
    }

    return;
  }
  messageAucune.classList.remove("visible");

  table.forEach((element) => {
    const div_carte = document.createElement("div");
    div_carte.classList.add("div_carte");

    const image = document.createElement("img");
    image.alt = element.name;
    image.classList.add("image-plante");
    image.src =
      element.image || "assets/Illustration botanique en pot__end__.png";

    const div_titres = document.createElement("div");
    div_titres.classList.add("div_titres");
    const div_badges = document.createElement("div");
    div_badges.classList.add("div_badges");

    const category = document.createElement("span");
    category.textContent = element.category;
    category.classList.add("category-plante");

    div_badges.appendChild(category);

    if (element.quantity <= 5) {
      const alerte = document.createElement("span");
      alerte.textContent = "Stock critique";
      alerte.classList.add("stock-critique");

      div_badges.appendChild(alerte);
    }
    const nom = document.createElement("h3");
    nom.textContent = element.name;

    const nom_sientifique = document.createElement("p");
    nom_sientifique.textContent = element.scientificName;
    nom_sientifique.classList.add("nom-scientifique");

    const div_infos = document.createElement("div");
    div_infos.classList.add("div-infos");

    const prix = document.createElement("h4");
    prix.textContent = element.price + " DH";

    const stock = document.createElement("p");
    stock.textContent = element.quantity + " Quantité";

    div_infos.append(prix, stock);

    const exposition = document.createElement("p");
    exposition.textContent = element.exposition;
    exposition.classList.add("exposition-plante");
    const div_button = document.createElement("div");
    div_button.classList.add("div_button");

    const btn_modifier = document.createElement("button");
    btn_modifier.textContent = "Modifier";
    btn_modifier.classList.add("btn-modifier");
    btn_modifier.addEventListener("click", function () {
      console.log(element);
      modification(element);
      dialog.showModal();
    });

    const btn_supprimer = document.createElement("button");
    btn_supprimer.textContent = "Supprimer";
    btn_supprimer.classList.add("btn-supprimer");
    btn_supprimer.addEventListener("click", function () {
      dialog_confirmation.showModal();
      id_supprimer = element.id;
    });
    div_button.append(btn_modifier, btn_supprimer);

    div_titres.append(
      div_badges,
      nom,
      nom_sientifique,
      exposition,
      div_infos,
      div_button,
    );

    div_carte.append(image, div_titres);

    list_plante.append(div_carte);
  });
}
// actualiserInterface 
 function actualiserInterface() {
    Rechrche();
    statistique();
    Stock_critique();
}

// la fonction d filtrage
function Rechrche() {
  let filtrage = table_plante.filter((plante) => {
    let nom = plante.name.toLowerCase();
    let nomScientifique = plante.scientificName.toLowerCase();
    let valeur = button_recherche.value.toLowerCase();
    let rechrche =
      nom.includes(valeur) || nomScientifique.includes(valeur) || valeur == "";
    let tri_category =
      categorie_plante.value == "" || plante.category == categorie_plante.value;
    return rechrche && tri_category;
  });
  switch (tri_plante.value) {
    case "nom-asc":
      filtrage.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "nom-desc":
      filtrage.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "prix-asc":
      filtrage.sort((a, b) => a.price - b.price);
      break;
    case "prix-desc":
      filtrage.sort((a, b) => b.price - a.price);
      break;
    case "stock-asc":
      filtrage.sort((a, b) => a.quantity - b.quantity);
      break;
    case "stock-desc":
      filtrage.sort((a, b) => b.quantity - a.quantity);
      break;
    default:
      break;
  }
  affichage(filtrage);
}
// la fonction  de statistique
function statistique() {
  const quantity = document.getElementById("Unites");
  const prix = document.getElementById("prixtotale");
  const References = document.getElementById("References");
  const nombreblante = document.getElementById("nombreblante");

  const prix_total = table_plante.reduce((total, plante) => {
    return total + plante.price * plante.quantity;
  }, 0);
  const quantity_total = table_plante.reduce((total, plante) => {
    return total + plante.quantity;
  }, 0);
  const referense = table_plante.filter((plante) => {
    return plante.quantity > 0;
  });
  
  References.textContent = referense.length;
  quantity.textContent = quantity_total;
  prix.textContent = prix_total;
  nombreblante.textContent = `${referense.length} plantes`;
}

// la fonction de stock critique
function Stock_critique() {
  const liste = document.getElementById("liste_critique");
  const nombre = document.getElementById("nombre_critiques");

  const critiques = table_plante.filter(function (plante) {
    return plante.quantity <= 5;
  });

  nombre.textContent = critiques.length;
  liste.innerHTML = "";

  if (critiques.length === 0) {
    liste.innerHTML = "<p class='aucune_alerte'>Aucune alerte de stock 🌿</p>";
    return;
  }

  critiques.forEach(function (plante) {
    const ligne = document.createElement("div");
    ligne.className = "ligne_critique";

    const nom = document.createElement("span");
    nom.textContent = plante.name;

    const reste = document.createElement("span");
    reste.className = "reste";
    reste.textContent = plante.quantity + " restants";

    ligne.append(nom, reste);
    liste.appendChild(ligne);
  });
}
//Gestion des formulaires 
function plante_modfier() {
  titre_modifier.textContent = "Ajouter une plante";
  text_modifier.textContent =
    " Enrichissez votre pépinière avec de nouvelles plantes et gardez votre collection bien organisée.";
}
//Gestion de la météo
async function Rechreh_Api() {
    const message = document.getElementById("message-meteo");
    const numeroRequete = ++requeteMeteo;
    
    const nomVille = ville_rechrche.value.trim();

    if (nomVille === "") {
        vider_meteo();
        message.className = "erreur";
        message.textContent = "Veuillez saisir une ville.";
        return;
    }

    if (!navigator.onLine) {
        vider_meteo();
        message.className = "erreur";
        message.textContent =
            "Connexion Internet indisponible. Vérifiez votre connexion et réessayez.";
        return;
    }

    message.className = "chargement";
    message.textContent = "Chargement des données météo...";

    try {
        const ville = await recuperlenom(nomVille);

        if (numeroRequete !== requeteMeteo) return;

        if (!ville) {
            vider_meteo();
            message.className = "erreur";
            message.textContent =
                "Aucune ville trouvée. Veuillez saisir une autre ville.";
            return;
        }

 const meteo = await affiche_info(
  ville.latitude,
  ville.longitude
);


if (numeroRequete !== requeteMeteo) return;


document.getElementById("temperature").textContent =
  `${meteo.temperature}°C`;

document.getElementById("vent").textContent =
  `${meteo.vent} km/h`;

document.getElementById("pluie").textContent =
  `${meteo.pluie} mm`;

donnerConseil(meteo.temperature, meteo.pluie);

ville_metio.textContent = `${ville.name}, ${ville.country}`;

        message.className = "";
        message.textContent = "";

    } catch (error) {
        if (numeroRequete !== requeteMeteo) return;

        vider_meteo();

        message.className = "erreur";
        message.textContent =
            "Impossible de récupérer les données météo. Vérifiez votre connexion Internet.";

        console.error(error);
    }
}

function donnerConseil(temperature, pluie) {
  const Conseil = document.getElementById("Conseil");
  Conseil.textContent = "Conditions normales : arrosage habituel.";
  if (pluie > 0) {
    Conseil.textContent = "Pluie : réduire l'arrosage extérieur.";
  }
  if (temperature >= 30) {
    Conseil.textContent = "Forte chaleur : surveiller l'hydratation.";
  }
}
async function recuperlenom(name) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=10&language=fr&format=json`,
  );

  if (!response.ok) {
    throw new Error("Erreur serveur lors de la recherche de la ville.");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    return null;
  }

  return data.results[0];
}
async function affiche_info(latitude, longitude) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`
  );

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération de la météo.");
  }

  const data = await response.json();

  if (!data.current) {
    throw new Error("Les données météo sont indisponibles.");
  }

  return {
    temperature: data.current.temperature_2m,
    vent: data.current.wind_speed_10m,
    pluie: data.current.precipitation
  };
}
function vider_meteo() {
  document.getElementById("temperature").textContent = `--°C`;
  document.getElementById("vent").textContent = ` -- km/h`;
  document.getElementById("pluie").textContent = ` -- mm`;
  ville_metio.textContent = `--`;
  document.getElementById("Conseil").textContent = "--";
}
tri_plante.addEventListener("change", Rechrche);
button_recherche.addEventListener("input", Rechrche);
categorie_plante.addEventListener("change", Rechrche);
// confirmation de supprimer
Annuler_supprimer.addEventListener("click", () => {
  dialog_confirmation.close();
  erreurNom.textContent = "";
  erreurScientifique.textContent = "";
  erreurQuantite.textContent = "";
  erreurPrix.textContent = "";
  erreurImage.textContent = "";
  erreurCategorie.textContent = "";
  erreurExposition.textContent = "";
});
inputNom.addEventListener("input", function () {
  const nom = inputNom.value.trim();

  if (nom === "") {
    erreurNom.textContent = "";
  } else if (!nomregex.test(nom)) {
    erreurNom.textContent = "Le nom doit contenir entre 3 et 30 caractères.";
  } else {
    erreurNom.textContent = "";
  }
});

inputScientifique.addEventListener("input", function () {
  const scientifique = inputScientifique.value.trim();

  if (scientifique === "") {
    erreurScientifique.textContent = "";
  } else if (!regexScientifique.test(scientifique)) {
    erreurScientifique.textContent =
      "Le nom scientifique doit contenir entre 3 et 50 caractères.";
  } else {
    erreurScientifique.textContent = "";
  }
});
inputPrix.addEventListener("input", function () {
  const prix = inputPrix.value.trim();

  if (prix === "") {
    erreurPrix.textContent = "";
  } else if (!regexPrix.test(prix) || Number(prix) <= 0) {
    erreurPrix.textContent = "Veuillez saisir un prix supérieur à 0.";
  } else {
    erreurPrix.textContent = "";
  }
});
inputQuantite.addEventListener("input", function () {
  const quantite = inputQuantite.value.trim();

  if (quantite === "") {
    erreurQuantite.textContent = "";
  } else if (!regexQuantite.test(quantite)) {
    erreurQuantite.textContent =
      "La quantité doit être un nombre entier positif.";
  } else {
    erreurQuantite.textContent = "";
  }
});
inputImage.addEventListener("input", function () {
  const image = inputImage.value.trim();

  if (image === "") {
    erreurImage.textContent = "";
  } else if (!regexImage.test(image)) {
    erreurImage.textContent = "Veuillez saisir une URL valide.";
  } else {
    erreurImage.textContent = "";
  }
});
supprimer_plante.addEventListener("click", () => {
  supprimer(id_supprimer);
   actualiserInterface()
  dialog_confirmation.close();
  id_supprimer = null;
});
btnAjouter.addEventListener("click", () => {
  form.reset();
  idmodification = null;
  plante_modfier();
  dialog.showModal();
});
btnAnnuler.addEventListener("click", () => {
  dialog.close();
  plante_modfier();
  idmodification = null;
  form.reset();
});
form.addEventListener("submit", function (event) {
  event.preventDefault();
  ajouter();
});
document.getElementById("reset_filtre").addEventListener("click", () => {
  button_recherche.value = "";
  categorie_plante.value = "";
  tri_plante.value = "";

  Rechrche();
});
ville_rechrche.addEventListener("input", () => {
    requeteMeteo++;
    const message = document.getElementById("message-meteo");

    message.className = "";
    message.textContent = "";

    vider_meteo();

    if (ville_rechrche.value.trim() !== "") {
        Rechreh_Api();
    }
});
window.addEventListener("offline", () => {
  requeteMeteo++;

  vider_meteo();

  const message = document.getElementById("message-meteo");
  message.className = "erreur";
  message.textContent =
    "Connexion Internet perdue. Vérifiez votre connexion.";
});

window.addEventListener("online", () => {
    const message = document.getElementById("message-meteo");

    message.className = "";
    message.textContent = "";

    if (ville_rechrche.value.trim() !== "") {
        Rechreh_Api();
    }
});
btnActualiserMeteo.addEventListener("click", function () {
    Rechreh_Api();
});
