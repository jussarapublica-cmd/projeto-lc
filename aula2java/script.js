// ===== NÃO APAGUE ESTA PARTE =====
// mostrar(texto) escreve uma linha na página.
// Na semana do DOM vocês vão entender como ela funciona.
function mostrar(texto) {
    const linha = document.createElement("p");
    linha.textContent = texto;
    document.getElementById("saida").appendChild(linha);
}
// ===== ESSE CÓDIGO AQUI É REEFERENTE AS AULAS DE SÁBADO =====


//EXERCÍCIO 4
mostrar("EXERCÍCIO 4")

let hora = Number(prompt("Digite a hora"));
let minutos = Number(prompt("Digite os minutos"));
let segundos = Number(prompt("Digite os segundos"));

let totalsegundos = hora * 3600 + minutos * 60 + segundos

mostrar(totalsegundos + "s");

//EXERCÍCIO 5
mostrar("EXERCÍCIO 5")

let nota1 = Number(prompt("Digite a primeira nota"));
let nota2 = Number(prompt("Digite a segunda nota"));
let nota3 = Number(prompt("Digite a terceira nota"));

let resultado = (nota1 + nota2 + nota3) / 3

mostrar(resultado);

//EXERCÍCIO 8
mostrar("EXERCÍCIO 8");

let numero1 = Number(prompt("Digite um número"));
let numero2 = Number(prompt("Digite um número"));
let numero3 = Number(prompt("Digite um número"));
let maior;

if (numero1 >= numero2 && numero1 >= numero3){
    maior = numero1;
}
if ( numero2 >= numero3 && numero2 >= numero1){
    maior = numero2;
}
if (numero3 >= numero2 && numero3 >= numero1){
    maior = numero3;
}

mostrar(maior);


//EXERCÍCIO 15
mostrar("EXERCÍCIO 15")



 



