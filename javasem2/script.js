// ===== NÃO APAGUE ESTA PARTE =====
// mostrar(texto) escreve uma linha na página.
// Na semana do DOM vocês vão entender como ela funciona.
function mostrar(texto) {
    const linha = document.createElement("p");
    linha.textContent = texto;
    document.getElementById("saida").appendChild(linha);
}
// ===== SEU CÓDIGO COMEÇA AQUI =====


//EXERCÍCIO 6

let nota = Number(prompt("Qual é a nota?"));

if (nota >= 9) {
  mostrar("Aprovado com destaque!");
} else if (nota >= 6) {
  mostrar("Aprovado");
} else {
  mostrar("Recuperação");
}

/*
Se fosse visto primeiro "nota >= 6", uma nota como 9.5 já satisfaria essa condição
e entraria logo no bloco "Aprovado", impedindo que chegasse a "nota >= 9"
("Aprovado com destaque!"). Por isso, colocamos a condição mais restritiva (maior) primeiro.
*/

//EXERCÍCIO 7

let numero = Number(prompt("Digite um número inteiro:"));

if (numero % 2 === 0) {
  mostrar(`${numero} é par`);
} else {
  mostrar(`${numero} é ímpar`);
}


//EXERCÍCIO 8


let n1 = Number(prompt("Digite o primeiro número:"));
let n2 = Number(prompt("Digite o segundo número:"));
let n3 = Number(prompt("Digite o terceiro número:"));

let maiorAteAgora = n1;

if (n2 > maiorAteAgora) {
  maiorAteAgora = n2;
}

if (n3 > maiorAteAgora) {
  maiorAteAgora = n3;
}

mostrar(`O maior é ${maiorAteAgora}`);


//EXERCÍCIO 9


let ano = Number(prompt("Digite um ano:"));

if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
  mostrar(`${ano} é bissexto`);
} else {
  mostrar(`${ano} não é bissexto`);
}



//EXERCÍCIO 10


let a = Number(prompt("Digite o lado 1:"));
let b = Number(prompt("Digite o lado 2:"));
let c = Number(prompt("Digite o lado 3:"));

if (a < b + c && b < a + c && c < a + b) {
  if (a === b && b === c) {
    mostrar("Triângulo equilátero");
  } else if (a === b || a === c || b === c) {
    mostrar("Triângulo isósceles");
  } else {
    mostrar("Triângulo escaleno");
  }
} else {
  mostrar("Esses lados não formam um triângulo");
}
