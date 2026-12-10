// ===== NÃO APAGUE ESTA PARTE =====
// mostrar(texto) escreve uma linha na página.
// Na semana do DOM vocês vão entender como ela funciona.
function mostrar(texto) {
    const linha = document.createElement("p");
    linha.textContent = texto;
    document.getElementById("saida").appendChild(linha);
}
// ===== SEU CÓDIGO COMEÇA AQUI =====

//EXERCÍCIO 11

let numero = Number(prompt("Digite um número:"));
let ateQuanto = Number(prompt("Até quanto?"));

for (let i = 1; i <= ateQuanto; i++) {
  mostrar(numero + " x " + i + " = " + (numero * i));
}

//EXERCÍCIO 12

let inicio = Number(prompt("De qual número a contagem começa?"));

for (let i = inicio; i >= 1; i--) {
  if (i <= 3) {
    mostrar(i + "... atenção!");
  } else {
    mostrar(i);
  }
}
mostrar("Lançou!");

// Se digitar 0, a contagem não aparece porque a condição do for
// é i >= 1. Como 0 já é menor que 1, o loop nem começa,
// e o programa vai direto para o "Lançou!".

//EXERCÍCIO 13

let aprovados = 0;
let soma = 0;

for (let i = 1; i <= 5; i++) {
  let nota = Number(prompt("Digite a nota do aluno " + i + ":"));
  soma = soma + nota;
  if (nota >= 6) {
    aprovados = aprovados + 1;
  }
}

let media = soma / 5;
mostrar("Aprovados: " + aprovados + " de 5 / Média da turma: " + media.toFixed(1));

//EXERCÍCIO 14

let n = Number(prompt("Digite um número:"));

for (let i = 1; i <= n; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
     mostrar("FizzBuzz");
  } else if (i % 3 === 0) {
    mostrar("Fizz");
  } else if (i % 5 === 0) {
    mostrar("Buzz");
  } else {
   mostrar(i);
  }
}


//EXERCÍCIO 15 

let num = Number(prompt("Digite n:"));
let m = Number(prompt("Digite m (número azarado):"));

let ganhou = 0;
let perdeu = 0;

for (let i = 1; i <= num; i++) {
  if (i % m === 0) {
    perdeu = perdeu + i;
  } else {
    ganhou = ganhou + i;
  }
}

let saldo = ganhou - perdeu;

mostrar("Ganhou: " + ganhou + ". Perdeu: " + perdeu + " / Saldo final: " + saldo);