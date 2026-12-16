// ===== NÃO APAGUE ESTA PARTE =====
// mostrar(texto) escreve uma linha na página.
// Na semana do DOM vocês vão entender como ela funciona.
function mostrar(texto) {
    const linha = document.createElement("p");
    linha.textContent = texto;
    document.getElementById("saida").appendChild(linha);
}
// ===== SEU CÓDIGO COMEÇA AQUI =====

//EXERCÍCIO 16

function area(base, altura) {
    return base * altura;
}

function perimetro(base, altura) {
    return 2 * (base + altura);
}

let base = Number(prompt("Digite a base:"));
let altura = Number(prompt("Digite a altura:"));

mostrar("Área:", area(base, altura));
mostrar("Perímetro:", perimetro(base, altura));

//EXERCÍCIO 17


function ehPar(n) {
    return n % 2 === 0;
}

let limite = Number(prompt("Digite um limite:"));

for (let i = 1; i <= limite; i++) {
    if (ehPar(i)) {
        mostrar(i);
    }
}

//EXERCÍCIO 18

function situacao(nota) {
    if (nota >= 9) {
        return "Aprovado com destaque!";
    } else if (nota >= 7) {
        return "Aprovado";
    } else {
        return "Recuperação";
    }
}

for (let i = 1; i <= 3; i++) {
    let nota = Number(prompt("Digite a nota do aluno " + i));

    mostrar("Aluno " + i + ": " + situacao(nota));
}

//EXERCÍCIO 19

function maior(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

function maiorDeTres(a, b, c) {
    return maior(maior(a, b), c);
}

mostrar(maiorDeTres(3, 9, 5));
mostrar(maiorDeTres(10, 2, 7));
mostrar(maiorDeTres(2, 6, 6));
mostrar(maiorDeTres(-3, -1, -8));

//EXERCÍCIO 20

function fatorial(n) {
    let resultado = 1;

    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }

    return resultado;
}

mostrar(fatorial(0));
mostrar(fatorial(1));
mostrar(fatorial(5));
mostrar(fatorial(10));