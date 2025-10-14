const prompt = require("prompt-sync")();
let age = prompt("veuillez entrer votre age :");
console.log("age = " +age);
if (age>=18){
    console.log("vous etes Egligible a vote");
} else {
    console.log("vous n'etes pas Egligible a vote");
}
    