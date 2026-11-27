function maiorDeDois(a, b) {
    return a > b ? a : b;
}

let primeiroNumero = parseFloat(prompt("Digite o primeiro número:"));

let segundoNumero = parseFloat(prompt("Digite o segundo número:"));

let resultado = maiorDeDois(primeiroNumero, segundoNumero);

console.log("O maior número é: " + resultado);