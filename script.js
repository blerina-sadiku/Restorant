
let fotografite = [
    "ushqimi.jpg",
    "images/pasta.jpg",
    "images/pica.jpg"
];

let numriFotos = 0;

function shfaqFoton() {
    document.getElementById("fotoSlider").src = fotografite[numriFotos];
}

function fotoPas() {
    numriFotos++;

    if (numriFotos >= fotografite.length) {
        numriFotos = 0;
    }

    shfaqFoton();
}

function fotoPara() {
    numriFotos--;

    if (numriFotos < 0) {
        numriFotos = fotografite.length - 1;
    }

    shfaqFoton();
}
