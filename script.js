
const  table_plante =[]
let id_comt = table_plante.length ;


async function Recupererplante() {
    
    try {
        const response = await fetch("./plants.json")
        const Plantes = await response.json();  
              table_plante.push(...Plantes.plants);
        console.log(Plantes.plants);
          affichage(table_plante);
           
               
    } catch (error) {
         console.log(error.message);    
    }   
}
Recupererplante()

       


function affichage(table) {

    const list_plante = document.querySelector("#list_plante");

    list_plante.innerHTML = "";

    table.forEach(element => {

        
        const div_carte = document.createElement("div");
              div_carte.classList.add("div_carte");

        const image = document.createElement("img");
              image.alt = element.name;
              image.classList.add("image-plante");
              image.src = element.image || "assets/Illustration botanique en pot__end__.png";

        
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

        const btn_supprimer = document.createElement("button");
              btn_supprimer.textContent = "Supprimer";
              btn_supprimer.classList.add("btn-supprimer");

        div_button.append(btn_modifier, btn_supprimer);

        
        div_titres.append(
            category,
            nom,
            nom_sientifique,
            exposition,
            div_infos,
            div_button
        );

        div_carte.append(image, div_titres);

        list_plante.append(div_carte);

    });
}

 
 function ajouter() {
    const form = document.querySelector(".form-plante");
    const image = document.querySelector("#image").value;
    const category = document.querySelector("#categorie").value;
    const nom = document.querySelector("#nom").value;
    const prix = document.querySelector("#prix").value;
    const exposition = document.querySelector("#exposition").value;
    const quantite = document.querySelector("#quantite").value;
    const scientificName = document.querySelector("#scientificName").value;
      
    const plante_ajouter = {
           name:nom, 
           scientificName: scientificName,
           category: category,
           exposition: exposition ,
           price:prix ,
           quantity: quantite,
           image:image ,
           
           id: `plt-${id_comt + 1}`

    }
    table_plante.push(plante_ajouter);
     form.reset();
     console.log(table_plante);
      id_comt++ 
    affichage(table_plante);
 }
  const button_ajouter = document.getElementById("btn-ajouter");
        button_ajouter.addEventListener("click",function (event) {
            event.preventDefault();
            ajouter()
            
        })
        console.log(button_ajouter);