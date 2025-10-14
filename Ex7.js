const prompt = require("prompt-sync")();
let mdp = prompt("entrez un mot de passe : ");
const carsp = /[!@#$%^&*(),.?":{}|<>]/;
console.log("mot de passe est " +mdp);
if(mdp<6){
    console.log("mot de passe est faible")
} else if (mdp>=6 ){
    console.log("mot de passe est moyen");
} else if(mdp>=8 && carsp){
    console.log("mot de passe est fort");
} else{
    console.log("erreur")
}