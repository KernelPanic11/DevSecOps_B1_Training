const catFactInfo = document.getElementById("catFactInfo");
const catFactBtn = document.getElementById("catFactBtn");




catFactBtn.addEventListener("click", () => {
    console.log("Je suis là");
    fetch("/catfacts/api")
    .then(reponseFetch => reponseFetch.json())
    .then(myCatFact => catFactInfo.textContent = myCatFact.fact)
});