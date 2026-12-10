// ===== NÃO APAGUE ESTA PARTE =====
// mostrar(texto) escreve uma linha na página.
// Na semana do DOM vocês vão entender como ela funciona.
function mostrar(texto) {
    const linha = document.createElement("p");
    linha.textContent = texto;
    document.getElementById("saida").appendChild(linha);
}
// ===== ESSE CÓDIGO AQUI É REEFERENTE AS AULAS DE SÁBADO =====

//====ESSA PARTE AQUI É PARA O SITE FAZER PERGUNTAS====
let idade = prompt("Qual é a sua idade?");
let nome = prompt("Qual é o seu nome?");

mostrar ( nome +": "+ idade)


//AQUI EU VOU ESCREVER SOBRE NOTAS

let nota= prompt("Digite aqui a nota");
let resultado= "AP/RP";


nota = parseInt(nota);
if (nota >= 6)  {
    resultado =" APROVADO";
}  else {
    resultado = " REPROVADO";
}

mostrar(nota);
mostrar(resultado);


//ESSA PARTE É PARA FAZER UMA SEQUÊNCIA SEM PRECISAR ESCREVER MUITO