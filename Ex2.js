const prompt = require("prompt-sync")();
let a = prompt("entrez un nombre : ");
console.log("a = " +a);
if(a<0){
    console.log("le nombre est negatif");
}else if (a>0){
    console.log("le nombre est positif");
} else{
    console.log("le nombre est null");
}