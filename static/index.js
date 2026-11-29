const kekeceImg = document.getElementById("kekeceImg");
const kekeceBtn = document.getElementById("kekeceBtn");
let isPointerLeft = false;

const infoTexteSeul = document.getElementById("info");
const boutonTexteSeul = document.getElementById("bouton");
const resetTexteSeul = document.getElementById("reset");

// const resetTexteSeul = document.getElementById("reset");
// const resetTexteSeul = document.getElementById("reset");

kekeceBtn.addEventListener("click", () => {
    isPointerLeft = false;
    kekeceImg.src = "../static/squirtle-gang-squirtle.gif";
    kekeceImg.hidden = false;
    kekeceBtn.hidden = true;
    console.log("CLICK : isPointerLeft = " + isPointerLeft);
});

kekeceImg.addEventListener("pointerleave", () => {
    isPointerLeft = true;
    console.log("La souris est sortie !");
    console.log("LEAVE : isPointerLeft = " + isPointerLeft);
    //kekeceImg.hidden = true;
});

kekeceImg.addEventListener("pointerenter", () => {
    if (isPointerLeft === true) {
        isPointerLeft = false;
        console.log("La souris est revenu, CACHE TOI !!");
        kekeceImg.hidden = true;
        kekeceBtn.hidden = false;
        console.log("ENTRER : isPointerLeft = " + isPointerLeft);
    };
});



boutonTexteSeul.addEventListener("click", () => {
    infoTexteSeul.textContent = "Tiens, le texte a changé !";
    boutonTexteSeul = true;
    resetTexteSeul.hidden = false; 
});

resetTexteSeul.addEventListener("click", () => {
    infoTexteSeul.textContent = "Tiens, le texte vient de se RESET !";
    boutonTexteSeul = false;
    resetTexteSeul.hidden = true;
});


