const prompt = require("prompt-sync")();
let annee = prompt("entez l'annee : ");
if (( annee % 4 ==0 && annee % 100!==0 )||(annee % 400==0)){
    console.log("l'annee est bissextile ")
} 
else{
console.log("l'annee n'est pas une année bissextile")
}
    