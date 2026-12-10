// ===== NÃO APAGUE ESTA PARTE =====
// mostrar(texto) escreve uma linha na página.
// Na semana do DOM vocês vão entender como ela funciona.
function mostrar(texto) {
    const linha = document.createElement("p");
    linha.textContent = texto;
    document.getElementById("saida").appendChild(linha);
}
// ===== SEU CÓDIGO COMEÇA AQUI =====
//ATIVIDADE 1
const nome = "Jussara";
let idade = 15;
const turma = "1º B";


mostrar("Meu nome é " + nome + ", tenho " + idade + " anos e sou do " + turma );


let idadeAnoQueVem = idade + 1;
mostrar("Ano que vem terei " + idadeAnoQueVem + " anos.");

/* 
Experimento: Se tirarmos os parênteses (ou se fizéssemos a soma sem garantir a ordem correta caso estivéssemos concatenando textos diretamente, ex: idade + 1 sem conversão), 
o JavaScript pode tratar o número como texto e concatenar em vez de somar matematicamente se houver interpolação direta incorreta. 
Neste caso específico, como 'idade' é número, 'idade + 1' faz a soma matemática. Se fizéssemos "string" + idade + 1 sem parênteses em algumas situações, geraria colagem de texto.
*/


//ATIVIDADE 2

let qtdSalgados = Number(prompt("Quantos salgados você quer?"));
let qtdSucos = Number(prompt("Quantos sucos você quer?"));

let totalItens = qtdSalgados + qtdSucos;
let valorPagar = (qtdSalgados * 3) + (qtdSucos * 2);

mostrar("Itens: " + totalItens );
mostrar("Total a pagar: R$ " + valorPagar);

//ATIVIDADE 3

let nota= prompt("Digite aqui a nota dos alunos");


nota= parseInt(nota)
if (nota >=9) {
    resultado= "APROVADO COM DESTAQUE!";
} 
else if (nota >=6) {
    resultado= "APROVADO"
}

else {
    resultado= "RECUPERAÇÃO";
}

mostrar(nota);
mostrar(resultado);
// O COMPUTADOR SEGUE OS COMANDOS DE CIMA PARA BAIXO ASSIM OLHANDO PRIMEIRO OS CÓDIGOS DE CIMA E SEGUINDO PARA OS PRÓXIMOS ATÉ ACHAR O CORREPONDENTE A O QUE ESTÁ SENDO PEDIDO.
   

//ATIVIDADE 4


let numero = Number(prompt("Digite um número:"));
let limite = Number(prompt("Até quanto?"));

for (let i = 1; i <= limite; i++) {
    mostrar(numero + " x " + i + " = " + (numero * i));
}


//ATIVIDADE 5

let aprovados = 0;

for (let i = 1; i <= 5; i++) {
    let nota = Number(prompt("Digite a nota do aluno " + i + ":"));

    if (nota >= 6) {
        aprovados++;
    }
}

mostrar("Aprovados: " + aprovados + " de 5");

//DESAFIO