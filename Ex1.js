const prompt = require("prompt-sync")();
let a = prompt("entrez un nombre :");
console.log("a = "+a)
if (a%2===0) {
    console.log("le nombre est pair ");
}
else {
    console.log("le nombre est impaire")
}
