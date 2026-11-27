function ehPar(numero) {
    return numero % 2 === 0;
}

let numero = parseInt(prompt("Digite um número:"));

let resultado = ehPar(numero);

console.log("O número é par? " + resultado);