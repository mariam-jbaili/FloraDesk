let table_plante = [];
let id_prochine = null;
let idmodification = null;
let id_supprimer = null ;
const dialog = document.getElementById("dialogPlante");
const btnAjouter = document.getElementById("ouvrir_dialog");
const btnAnnuler = document.getElementById("btnAnnuler");
const button_ajouter = document.getElementById("btn-ajouter");
const dialog_confirmation = document.getElementById("dialog_supprimer");
const Annuler_supprimer = document.getElementById("Annuler_supprimer");
const supprimer_plante = document.getElementById("supprimer_plante");
// la function dr recuperplante
async function Recupererplante() {
  try {
    const response = await fetch("./plants.json");
    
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

// la function d affichage
function affichage(table) {
  const list_plante = document.querySelector("#list_plante");

  list_plante.innerHTML = "";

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

    const category = document.createElement("span");
    category.textContent = element.category;
    category.classList.add("category-plante");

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

    if (element.quantity <= 5) {
      const alerte = document.createElement("span");
      alerte.textContent = "Stock critique";
      alerte.classList.add("stock-critique");

      div_titres.append(alerte);
    }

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
    btn_supprimer.addEventListener("click",function () {
          dialog_confirmation.showModal();
          id_supprimer = element.id ;
          
    })
    div_button.append(btn_modifier, btn_supprimer);

    div_titres.append(
      category,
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

//   la function d ajouter
function ajouter() {
  const form = document.querySelector(".form-plante");
  const image = document.querySelector("#image").value;
  const category = document.querySelector("#categorie").value;
  const nom = document.querySelector("#nom").value;
  const prix = document.querySelector("#prix").value;
  const exposition = document.querySelector("#exposition").value;
  const quantite = document.querySelector("#quantite").value;
  const scientificName = document.querySelector("#scientificName").value;
  if (idmodification == null) {
    let ida = ajouterdid(table_plante);

    const plante_ajouter = {
      name: nom,
      scientificName: scientificName,
      category: category,
      exposition: exposition,
      price: prix,
      quantity: quantite,
      image: image,
      id: `plt-${ida}`,
    };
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
        (plante.price = prix),
        (plante.quantity = quantite),
        (plante.image = image));
    }
    idmodification = null;
  }

  form.reset();
  console.log(table_plante);
  dialog.close();
  affichage(table_plante);
}

// la modification
function modification(plante) {
  document.getElementById("nom").value = plante.name;
  document.getElementById("scientificName").value = plante.scientificName;
  document.getElementById("quantite").value = plante.quantity;
  document.getElementById("categorie").value = plante.category;
  document.getElementById("prix").value = plante.price;
  document.getElementById("exposition").value = plante.exposition;
  document.getElementById("image").value = plante.image;
  const titre_modifier = document.getElementById("titre_modifier");
  titre_modifier.textContent = "Modifier une plante";
  const text_modifier = document.getElementById("text_modifier");
  text_modifier.textContent =
    "Mettez à jour les informations de votre plante et gardez votre collection toujours à jour.";

  idmodification = plante.id;
}

btnAjouter.addEventListener("click", () => {
  dialog.showModal();
});
btnAnnuler.addEventListener("click", () => {
  dialog.close();
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});

button_ajouter.addEventListener("click", function (event) {
  event.preventDefault();
  ajouter();
});

// la fonction  de statistique
function statistique() {
  const quantity = document.getElementById("Unites");
  const prix = document.getElementById("prix");
  const References = document.getElementById("References");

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

// la function ajouter id
function ajouterdid(table) {
  const ids = table.map(function (plante) {
    return Number(plante.id.split("-")[1]);
  });

  let nouveId;

  if (ids.length === 0) {
    nouveId = 1;
  } else {
    const maxid = Math.max(...ids);
    nouveId = maxid + 1;
  }

  return String(nouveId).padStart(3, "0");
}

// confirmation de supprimer 
Annuler_supprimer.addEventListener("click",(d)=>{
      dialog_confirmation.close()
})
// la function de suprimer
function supprimer(ID) {
    const id_suprimer = table_plante.find((plante)=>{
          return plante.id == ID ;
    })
    if (id_suprimer) {
         table_plante  = table_plante.filter((plante)=>{
                 return plante.id !== ID; 
         })
         
    }

}

supprimer_plante.addEventListener("click", () => {
    supprimer(id_supprimer);

    affichage(table_plante);
    statistique();
    Stock_critique();

    dialog_confirmation.close();
    id_supprimer = null;

});

