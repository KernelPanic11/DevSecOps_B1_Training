
const nomDresseur = "Red"; // attention à name -> nom global du navigateur également appelé name, défini dans les types de lib.dom.d.ts
let niveauDresseur = 30;

console.log(`
    ############
    # AFFICHAGE
    ############
`);
console.log(`Le nom du dresseur est ${nomDresseur}, il est de niveau ${niveauDresseur}`);

console.log("Le nom du dresseur est " + nomDresseur + ", il est de niveau " + niveauDresseur);

console.log("Le nom du dresseur est", nomDresseur, ", il est de niveau", niveauDresseur);



alert("UN POKEMON SAUVAGE APPARAIT AHHHHHHHHHH !!!!!!!!!!!!!!");



console.log(`
    ################
    # POINT VIRGULE
    ################
`);
// Point virgule :
const message = "Bonjour";
[1, 2, 3].forEach((nombre) => console.log(nombre));






console.log(`
    ###########################
    # TYPES DE VARIABLES ET IF
    ###########################
`);
const nom = "Pikachu";            // texte
let niveau = 12;                 // nombre
let estKO = false;              // booléen
let pokemonChoisi = 1;      // null : absence volontaire de valeur





let pokemonPrefere = "Carapuce";

function afficherPokemon(nom) {
    console.log("Mon pokémon préféré est " + nom);
}

afficherPokemon(pokemonPrefere);




if (pokemonChoisi === null) {
    console.log("Choisis un Pokémon avant de continuer.");
}
else if (nom === "Pikachu") {
    console.log("Pikachu, je te choisis !");
}
else {
    console.log("Erreur");
}


console.log(`
    ############
    # == VS ===
    ############
`);
console.log(5 == "5");  // true : "5" est converti en nombre
console.log(5 === "5"); // false : nombre et texte sont de types différents



if (niveau > 10) {
    alert("Ton pokémon est trop fort !");
}
else if (niveau > 5) {
    alert("Ton pokémon est un peu nul quand même...");
    alert("Aller on lui rajoute quelques niveau, c'est cadeau !");
    niveau + 3;
}
else {
    alert("No comment");
}


while (niveau < 10) {
    niveau++;
}


console.log(`
    ########################
    # LISTES ET BOUCLES FOR
    ########################
`);

const listAttack = ["Charge", "Eclair", "Vive-Attaque"]; 

for (let compteur = 0; compteur < listAttack.length; compteur++) {
    console.log(`Attaque : ${listAttack[compteur]}`);
}

for(const attaque of listAttack) {
    console.log(`Attaque avec const attaque : ${attaque}`);
}


listAttack.forEach((element) => {
    console.log(`Mon for avec variable element : ${element}`);
})



const pokemons = [
    {nom : "Draco", niveau : 30, id : 100},
    {nom : "Tortank", niveau : 50, id : 6},
    {nom : "Mewtwo", niveau : 100, id : 151}
]

console.log(`Le niveau de ${pokemons[0].nom} est ${pokemons[0].niveau}, et son id ${pokemons[0].id}`);


listPokemon.forEach((pokemon) => {
    console.log(pokemon)
})







const listAttack = ["Éclair", "Vive-Attaque", "Fatal-Foudre"];

for (let index = 0; index < listAttack.length; index++) {
  const attaqueIndex = listAttack[index];
  console.log("Attaque (index) :", attaqueIndex);
}

for (const attaqueOf of listAttack) {
  console.log("Attaque (of) :", attaqueOf);
}

// Lire "=>" comme "reçoit x et fait y »
// Ici "=>" reçoit "listAttack.forEach((attaqueFleche)" et fais console.log("Attaque (fleche) :", attaqueFleche);
listAttack.forEach((attaqueFleche) => {
  console.log("Attaque (fleche) :", attaqueFleche);
});


console.log(`
    ############
    # FONCTIONS
    ############
`);
function afficherPokemon(nom, niveau) {
  console.log(`Dans ma fonction : ${nom} est au niveau ${niveau}`);
}

afficherPokemon("Pikachu", 12);



console.log(`
    #########
    # OBJETS
    #########
`);
const pokemon = {
  nom: "Pikachu",
  niveau: 12,
  attaques: ["Éclair", "Vive-Attaque"]
};

console.log(pokemon.nom);
console.log(pokemon.attaques[0]);




console.log(`
    ######
    # DOM
    ######
`);
const monInfo = document.querySelector("#info");
const monBouton = document.querySelector("#bouton");
const monReset = document.querySelector("#reset");


monBouton.addEventListener("click", () => {
    console.log("Clic !");
    monInfo.textContent = "Pikachu de niveau 12 !";
});
// // Equivalence : 
// function afficherInfo() {
//     console.log("Clic !");
//     monInfo.textContent = "Pikachu de niveau 12 !";
// }

// bouton.addEventListener("click", afficherInfo);



monReset.addEventListener("mouseover", () => {
    console.log("Reset !");
    monInfo.textContent = "Tiens, un paragraphe tout seul !";
});


const kekeceBouton = document.getElementById("newPkmn");
const kekeceImage = document.getElementById("newInfo");


setTimeout(myFunction, 3000);

kekeceBouton.addEventListener("click", () => {
    kekeceImage.src = "../static/squirtle-gang-squirtle.gif";
    kekeceImage.hidden = false;
});




console.log(`
    #############
    # ASYNCHRONE
    #############
`);


async function chargerDonnees() {
    const reponse = await fetch("https://pokeapi.co/api/v2/pokemon/mewtwo");
    console.log(reponse);
    const pokemon = await reponse.json();
    //console.log(pokemon);

    return pokemon.stats[1].base_stat;
};









const typePkmn = document.querySelector("#typePkmn");
const teamRequete = document.querySelector("#teamRequete");

teamRequete.addEventListener("click", async () => {
    const monType = await chargerDonnees();
    typePkmn.textContent = monType;
});






