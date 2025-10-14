const prompt = require("prompt-sync")();
let nbr = prompt("donner un nombre :");
console.log("nbr = "+nbr);
if (nbr%3==0){
    console.log("Fizz");
} else if (nbr%5==0){
    console.log("Buzz");
} else if(nbr%3==0 && nbr%5==0){
    console.log("FizzBuzz")
} else {
    console.log(+nbr)
}
