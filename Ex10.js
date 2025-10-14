const prompt = require("prompt-sync")();
const nomcorrect = "admin"
const mdpcorrect = "1234"
let nom = prompt("entez le nom :");
console.log(+nom);
let mdp = prompt("entrez le mot de passe :")
console.log("mot de passe :"+mdp);
if(nom == nomcorrect){
    if(mdp == mdpcorrect){
        console.log("Bienvenue Admin");
    } else {
        console.log("Mot de passe incorrect");
    }
}else {
    console.log("Utilisateur introuvable");
}