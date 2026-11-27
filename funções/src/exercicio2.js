function dobro(numero) {
    return numero * 2;
}

let numeroUsuario = parseFloat(prompt("Digite um número:"));

let resultado = dobro(numeroUsuario);

console.log("O dobro é: " + resultado);