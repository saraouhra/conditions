const prompt = require("prompt-sync")();
let a =prompt("entrz un nombre a : ");
console.log("a = " +a)
let b =prompt("entrz un nombre b : ");
console.log("a = " +b)
    if(a>b) {
    console.log("le nombre le plus grand est " +a);
    }   else if (b>a){
    console.log("le plus grand nombre est " +b);
    }
    else 
    console.log("les deux nombres sont egaux");