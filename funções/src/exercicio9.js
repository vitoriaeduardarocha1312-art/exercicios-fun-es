function calcularDesconto(preco, percentual) {
    return preco - (preco * percentual / 100);
}

let preco = parseFloat(prompt("Digite o preço do produto:"));

let percentual = parseFloat(prompt("Digite o percentual de desconto:"));

let valorFinal = calcularDesconto(preco, percentual);

console.log("Valor final com desconto: R$ " + valorFinal);