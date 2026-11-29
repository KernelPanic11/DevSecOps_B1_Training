async function getNewPkmnFromFetch() {
    const ObjectPkmn = await fetch("/pokeapi/api");
    console.log("Object : " + ObjectPkmn);
    const newPkmn = await ObjectPkmn.json();
    console.log("newPkmn : " + newPkmn);

    return newPkmn;
}




const pokeInfo = document.getElementById("pokeInfo");
const pokeBtn = document.getElementById("pokeBtn");


pokeBtn.addEventListener("click", () => {
    console.log("Ici");
    //newPkmn = getNewPkmnFromFetch();
    fetch("/pokeapi/api").then(pokeAnswer => pokeAnswer.json()).then(newPokemon => pokeInfo.textContent = newPokemon.name)
    console.log("Là");

    console.log("newa = " + newPkmn.name);
    // pokeInfo.textContent = newPkmn.name;
    console.log(newPkmn.json());

});